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

모델명은 프로젝트 당시 기록입니다. 확인한 코드의 기본 식별자는 이미지 생성 `google/gemini-3.1-flash-image`, 임베딩 `google/gemini-embedding-2`, VLM `openai/gpt-5.6-luna`입니다. 환경변수로 변경할 수 있으므로 현재 운영 모델을 뜻하지 않습니다. [설정 원문](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/ai/app/core/config.py), [의존성](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/ai/requirements.txt)

## 추천 경로의 책임 분리

Spring은 후보 상품과 사용자 조건, 서비스 상태를 관리하고 FastAPI는 추천 순위를 계산합니다. 서비스 /rank는 전달받은 후보와 인덱스를 결합합니다. 별도 검색 데모 /search는 카탈로그 검색을 포함하므로 두 경로의 후보 수·동작을 같은 것으로 설명하지 않습니다.

- 상품 임베딩에는 자주 바뀌는 가격·판매 상태를 넣지 않고, 검색 조건과 서비스 DB에서 처리합니다.
- 초기 인덱스 로드는 캐시하고, 로드 실패도 60초 backoff로 기억합니다.
- VLM 속성은 허용 어휘를 검증하고, 생성한 추천 이유는 상품 근거에 없는 태그가 섞이면 폐기합니다.
- 리랭크 기능 활성화와 selective/always 모드를 분리합니다. 8/7에는 /rank의 요청 limit에 따라 판정 범위도 조정했습니다.
- 외부 이미지 다운로드는 허용 호스트를 확인합니다.

근거: [런타임 코드 매핑](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/AI_%EA%B8%B0%EB%8A%A5_%EC%BD%94%EB%93%9C_%EB%A7%A4%ED%95%91_%EB%9F%B0%ED%83%80%EC%9E%84_%EC%84%9C%EB%B9%84%EC%8A%A4.md), [요청 개수별 판정 범위 수정](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/477d1a5).

## 가상 피팅의 책임 분리

`POST /internal/v1/try-on`은 202로 작업을 접수합니다. 백그라운드에서 이미지를 가져와 프롬프트를 만들고 생성 API를 호출한 뒤, 결과 상태를 Spring에 콜백합니다.

- **PERSON BASE**: 아바타의 얼굴·체형·비율·포즈 기준.
- **GARMENT ONLY**: 의상의 색상·패턴·재질·구조 기준.
- **선택 사이즈 실측**: 아바타 기준 치수와 비교해 상대 핏 정보를 전달.
- **wearOptions**: enum을 실제 착용 행동을 지시하는 자연어로 변환.
- **자유 입력**: 의도치 않은 프롬프트 변경을 줄이는 가드 적용.

현재 구조는 FastAPI 백그라운드 작업과 메모리 상태를 사용합니다. 영속 작업 큐와 같은 재시작 복구를 AI 프로세스 단독으로 보장하는 구조는 아니며, Spring의 상태 조회·정합 복구와 함께 다룹니다. [구현](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/ai/app/services/tryon_jobs.py)

## 팀 전체 서비스 기술

| 영역 | 확인한 구성 | 내 작업과의 접점 |
| --- | --- | --- |
| Frontend | React 19, Vite 8, Zustand, TanStack Query, Tailwind CSS | 추천·피팅 계약과 평가 결과 공유 |
| 실시간 클라이언트 | LiveKit client, STOMP | 생성 결과가 공동 선택 흐름에 연결되는 서비스 맥락 |
| Backend | Java 21, Spring Boot 4.1.1-SNAPSHOT, Security, JPA, MySQL | 후보·상품 ID·사이즈·작업 상태·콜백 계약 |
| 배포 | Docker Compose, Nginx, Jenkins, EC2, S3 | AI 환경변수·스냅샷 마운트·이미지·DB 배포 연동 |

위 버전은 확인한 저장소 파일 기준이며 새로운 서비스에 대한 버전 권고가 아닙니다. FE/BE와 전체 인프라 구축은 팀 영역으로 구분합니다.

근거: [frontend/package.json](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/frontend/package.json), [backend/build.gradle](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/backend/build.gradle), [배포 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-08-04_ai_ec2_deployment_retrospective.md).
