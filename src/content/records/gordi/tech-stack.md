---
title: "기술 스택과 설계 선택"
label: "기술 선택"
order: 3
---

## 직접 구현한 AI 영역

| 기술 | 사용한 곳 | 선택·설계 이유 |
| --- | --- | --- |
| Python · FastAPI · Uvicorn | 추천·가상 피팅 내부 API, 평가 데모 | 데이터 처리 코드와 HTTP 서비스를 같은 언어로 연결 |
| Pydantic · pydantic-settings | 요청·응답 모델, 설정 | Spring과의 입출력 계약 및 환경별 설정 분리 |
| Gemini Embedding 2 | 텍스트·이미지를 반영한 768차원 상품 임베딩 | 상품명·태그와 이미지 정보를 함께 검색에 활용 |
| NumPy float64 | 인메모리 벡터 인덱스와 코사인 유사도 | 15k 규모에서 기존 점수 의미를 유지하며 Python 루프 비용 축소 |
| 규칙 기반 궁합·baseline | 색상·계절·스타일·TPO 점수, 장애 대체 경로 | 외부 모델이 없어도 결정적 추천 결과를 반환 |
| VLM · OpenRouter · HTTPX | 이미지 속성 추출, 후보 재정렬, 추천 설명 | 모델별 설정을 분리하고 결과를 구조화·검증 |
| Nano Banana 2 | 아바타와 의상으로 착장 이미지 생성 | 내부 2단계 블라인드 평가의 품질·응답시간 근거로 선정 |
| Boto3 · S3 | 상품 이미지 업로드 및 배포 데이터 연결 | 멱등 업로드와 이미지 식별·재사용 |
| PyMySQL · MySQL | 검수된 상품·사이즈 시드 | 서비스 DB 계약에 맞춘 트랜잭션 적용 |
| pytest | 추천·스키마·가상 피팅 등 검증 | 외부 모델 의존 동작과 입력 계약의 회귀 방지 |
| React 기반 별도 평가 UI | 블라인드 모델 비교·팀 평가 | 평가자에게 공급자·모델명을 숨기고 같은 입력의 결과 비교 |

모델명은 프로젝트 진행 당시 기록 기준이며, 저장소 설정 파일에 들어가 있는 기본 식별자는 이미지 생성 `google/gemini-3.1-flash-image`, 임베딩 `google/gemini-embedding-2`, VLM `openai/gpt-5.6-luna`(모두 환경 변수로 교체 가능)입니다. [설정 원문](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/ai/app/core/config.py), [의존성](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/ai/requirements.txt)

## 추천 경로의 책임 분리

Spring 백엔드는 후보 상품과 사용자 조건, 서비스 상태를 관리하고 FastAPI 서버는 전달받은 후보와 임베딩 인덱스를 결합해 추천 순위를 계산합니다. 별도로 만든 검색 데모(`/search`)는 전체 카탈로그 검색까지 포함하고 있어 실제 서비스용 `/rank`와는 후보 수와 동작 범위를 구분해 두었습니다.

- 자주 바뀌는 가격이나 판매 상태는 상품 임베딩에 넣지 않고 검색 필터와 서비스 DB 쪽에서 처리합니다.
- 초기 인덱스 로드는 메모리에 캐시하되, 로드에 실패하더라도 매 요청마다 큰 파일을 다시 읽지 않도록 60초 동안 재시도를 막고 기본 점수로 넘어가게 했습니다.
- VLM이 뽑은 속성은 허용 어휘 안에 있는지 확인하고, 생성된 추천 이유에 실제 상품 정보에 없는 태그가 섞여 있으면 버립니다.
- 재정렬 기능의 전체 활성화 여부와 선택적 생략(`selective`/`always`) 모드를 분리하고, 요청한 추천 개수(`limit`)에 맞춰 판정 범위도 함께 조절했습니다.
- 외부 이미지 다운로드 시에는 허용된 호스트인지 먼저 확인합니다.

근거: [런타임 코드 매핑](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/AI_%EA%B8%B0%EB%8A%A5_%EC%BD%94%EB%93%9C_%EB%A7%A4%ED%95%91_%EB%9F%B0%ED%83%80%EC%9E%84_%EC%84%9C%EB%B9%84%EC%8A%A4.md), [요청 개수별 판정 범위 수정](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/477d1a5).

## 가상 피팅의 책임 분리

`POST /internal/v1/try-on`은 오래 걸리는 생성 요청을 202로 먼저 접수한 뒤, 백그라운드에서 이미지를 내려받아 프롬프트를 조립하고 생성 결과를 Spring에 콜백으로 넘깁니다.

- **PERSON BASE**: 아바타의 얼굴·체형·비율·포즈를 유지하는 기준 입력
- **GARMENT ONLY**: 의상 사진에서 인물과 배경을 배제하고 색상·패턴·재질·형태만 참조하도록 분리한 입력
- **선택 사이즈 실측**: 선택한 사이즈 실측치를 아바타 치수와 비교해 상대적인 핏 정보를 전달
- **wearOptions**: 프론트에서 넘어온 enum 값을 실제 착용 행동을 지시하는 자연어 문장으로 변환
- **자유 입력**: 기존 프롬프트 규칙을 깨뜨리는 입력이 들어오지 않도록 가드 적용

가상 피팅은 FastAPI 백그라운드 작업과 메모리 상태를 쓰기 때문에 프로세스가 재시작될 때의 작업 상태 복구는 Spring 백엔드의 상태 조회·정합 처리와 맞물려 동작합니다. [구현](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/ai/app/services/tryon_jobs.py)

## 팀 전체 서비스 기술

| 영역 | 확인한 구성 | 내 작업과의 접점 |
| --- | --- | --- |
| Frontend | React 19, Vite 8, Zustand, TanStack Query, Tailwind CSS | 추천·피팅 API 규격 및 평가 결과 공유 |
| 실시간 클라이언트 | LiveKit client, STOMP | 생성 결과가 공동 티어표 흐름으로 이어지는 지점 |
| Backend | Java 21, Spring Boot 4.1.1-SNAPSHOT, Security, JPA, MySQL | 후보·상품 ID·사이즈·비동기 작업 상태·콜백 연동 |
| 배포 | Docker Compose, Nginx, Jenkins, EC2, S3 | AI 환경 변수·스냅샷 마운트·이미지·DB 적재 연동 |

적어 둔 버전은 프로젝트 마감 시점의 저장소 설정 파일 기준이며, 프론트엔드·백엔드 본체와 전체 배포 인프라는 팀원들이 구축했습니다.

근거: [frontend/package.json](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/frontend/package.json), [backend/build.gradle](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/backend/build.gradle), [배포 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-08-04_ai_ec2_deployment_retrospective.md).
