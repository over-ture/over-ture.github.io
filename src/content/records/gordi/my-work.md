---
title: "단계별로 맡은 일"
label: "맡은 일"
order: 1
---

Notion의 AI 역할 분담, 개인 평가자료, 구현 커밋과 회고를 대조했습니다. 팀원이 수행한 화면·실시간 통신·인증·전체 CI/CD 구축은 개인 실적으로 합산하지 않았습니다.

## 1. 기획을 구현 가능한 범위로 정리

AI 기술 검토를 바탕으로 기능명세_v2와 WBS 초안을 작성했습니다. 사용자 전신 사진 기반 VTON·정밀 3D와 6주 MVP를 구분하고, 초기에는 2D 아바타·착장 에셋 중심으로 범위를 좁혔습니다. 이후 모델 평가를 거쳐 실제 구현은 이미지 생성 API 기반 가상 피팅으로 발전했습니다.

- 기능별 우선순위, 사용자 흐름, 인수 조건, AI 입출력·실패 대체 경로를 명세에 포함했습니다.
- FE 3명·BE 3명·AI 1명의 작업 의존성과 통합 일정을 WBS에 정리했습니다.
- Discord–GitLab 알림 채널을 구성해 변경 내용을 공유했습니다.

근거: [개인 기획 단계 평가자료](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/01_%EC%A4%91%EA%B0%84%ED%8F%89%EA%B0%801/15%EA%B8%B0_%EA%B3%B5%ED%86%B5_D105_%EC%9E%84%ED%9A%A8%EB%AF%BC_Sub1_%ED%8F%89%EA%B0%80%EC%9E%90%EB%A3%8C.md), [Notion 팀 역할·일정](https://app.notion.com/p/bde35a4f3ca682918d5401cbc2945ecf).

## 2. 가상 피팅 모델을 고르기 위한 평가 도구 구축 · 7월 하순

같은 아바타·의상 입력으로 여러 모델을 실행하고, 모델명을 가린 채 모든 쌍을 비교하는 웹 도구를 만들었습니다. 선호도 외에도 의류 보존·체형 보존·자연스러움·결함 억제를 따로 채점했습니다.

1차 7개 후보에서 상위 4개를 남긴 뒤, 2차에는 상품 선택 사이즈의 실측과 아바타 치수를 비교한 동적 핏, 상·하의 조합, 착용컷 인물 오염 조건을 반영했습니다. 팀 평가자는 7명이고, 총 16 Run·933표를 수집했습니다. 최종 선택은 Nano Banana 2였습니다.

평가 설계·도구와 분석은 제가 담당했고, 933표는 **팀원이 함께 수행한 평가 결과**입니다. 후보 간 품질 점수는 반복 노출을 포함하므로 933개를 서로 독립인 표본으로 해석하지 않았습니다.

근거: [최종 선정 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-07-29_AI_%EC%9D%B4%EB%AF%B8%EC%A7%80_%EB%AA%A8%EB%8D%B8_%EC%B5%9C%EC%A2%85_%EC%84%A0%EC%A0%95_%ED%9A%8C%EA%B3%A0.md).

## 3. 상품 데이터에서 추천 API까지 연결 · 7/31 ~ 8/4

수집한 의류를 정규화하고, 이미지·사이즈 검수와 S3 업로드·MySQL 시드·임베딩 스냅샷 생성으로 이어지는 파이프라인을 구축했습니다. 추천은 텍스트와 이미지를 반영한 상품 임베딩, 조건 필터, 규칙 기반 궁합, 선택적 VLM 재정렬을 결합했습니다.

| 작업 | 구현 근거 |
| --- | --- |
| Spring 계약에 맞는 추천 rank 엔드포인트 | [4ec63f2](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/4ec63f2) |
| 의류 데이터 정규화·검증된 seed manifest | [070ac6e](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/070ac6e), [16c28a5](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/16c28a5) |
| 멱등 S3 업로드·트랜잭션 MySQL 시드 | [cc5d7d0](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/cc5d7d0), [ce190f7](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/ce190f7) |
| 멀티모달 임베딩·조건 필터 벡터 검색·궁합 점수 | [04753b9](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/04753b9), [9e1d5f6](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/9e1d5f6), [305521e](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/305521e) |
| 고정 baseline과 오프라인 평가 하네스 | [052e09c](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/052e09c) |
| VLM 속성 추출·재정렬·근거 제한 추천 설명 | [f12619c](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/f12619c), [c9c85b1](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/c9c85b1), [57f1f8b](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/57f1f8b) |
| 판정 병렬화·출력 축소 | [527c31f](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/527c31f) |
| 서비스 /rank 벡터 경로와 fallback | [e463427](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/e463427) |
| 가상 피팅 202 접수·생성·상태 콜백 | [a281251](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/a281251) |

EC2 배포 연동에서는 상품 이미지 1,991건과 DB 시드, DB의 실제 상품 ID에 맞춘 스냅샷 재발행을 담당했습니다. 임베딩 캐시 키에서 환경별 상품 ID를 제거해 재발행 시 API를 다시 호출하지 않도록 했습니다. 비밀값의 영구 주입과 전체 CI/CD는 인프라 담당자와 경계를 나눴습니다. [배포 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-08-04_ai_ec2_deployment_retrospective.md)

## 4. 추천의 약점을 사람 판정으로 진단 · 8/5 ~ 8/6

기존 순위 지표만으로는 “면접에 어울리는 옷인가”를 충분히 판단하기 어려워 24개 TPO 쿼리와 FIT/UNFIT/UNSURE 판정 도구를 만들었습니다. 첫 평가에서는 첫 출근·면접·겨울 데이트가 약했습니다.

이에 카탈로그를 1,991건에서 서비스 투입 15,192건으로 늘리고, 상황 태그를 상품 임베딩 문서와 추천 조건에 반영했습니다. 팀 판정 1,440건의 baseline과 1,680건의 재평가를 비교해 macro 적합률 0.7723 → 0.9267을 확인했습니다.

| 작업 | 근거 |
| --- | --- |
| VLM TPO 태깅과 임베딩 입력 결합 | [ddc81c5](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/ddc81c5), [9f670f9](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/9f670f9) |
| 전후 평가 결과 고정 | [d382bc5](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/d382bc5) |
| 15k 배포 실행 기록 | [7006eaf](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/7006eaf) |
| 벡터 검색을 NumPy float64 행렬 연산으로 전환 | [da4d7d0](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/da4d7d0) |

카탈로그·태그·검색 조건이 함께 바뀌었고 평가 인원도 6명에서 7명으로 달라졌습니다. 이 수치를 단일 모델의 개선량으로 설명하지는 않습니다.

## 5. 품질과 운영 지연을 함께 다듬기 · 8/6 ~ 8/7

VLM을 항상 적용해야 하는지도 블라인드 A/B로 확인했습니다. 전체 선호는 ON이 높았지만 평균 지연이 약 17배였습니다. 검색 점수의 차이로 호출을 생략하려는 가설은 선호와 상관이 낮아 기각했습니다. 대신 관측된 면접·하객·데일리 키워드에 좁게 적용하는 게이트를 구현했습니다.

| 작업 | 근거 |
| --- | --- |
| VLM ON/OFF 평가 도구와 72표 결과 | [673b74a](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/673b74a), [f718521](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/f718521) |
| 선택적 리랭크 게이트 | [4cfb814](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/4cfb814) |
| 스냅샷 로드 실패 backoff | [ab62ec8](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/ab62ec8) |
| 리랭크 전체 대기 deadline | [ecd237c](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/ecd237c) |
| 가상 피팅 레퍼런스 오염 방지·자유 입력 가드 | [c33a76b](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/c33a76b), [0dfcebf](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/0dfcebf) |
| 착용 방식 enum을 자연어 지시문으로 변환 | [e36184e](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/e36184e) |

마지막 wearOptions 수정 회고에는 테스트 232개 통과가 기록돼 있습니다. 이는 당시 실행 기록이며 이번 포트폴리오 정리에서 제품 테스트를 재실행한 수치가 아닙니다. 배포판의 넣어 입기/빼어 입기 QA는 같은 문서에 예정으로 남아 있어 완료 성과로 기재하지 않았습니다.
