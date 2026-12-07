---
title: "단계별로 맡은 일"
label: "맡은 일"
order: 1
---

Notion의 역할 분담 기록과 개인 평가자료, 실제 구현 커밋 및 회고 문서를 대조해 정리했습니다. 화면과 실시간 통신, 회원 인증, 전체 CI/CD 파이프라인은 팀원들이 맡았으며 아래에는 제가 직접 담당한 작업만 추렸습니다.

## 1. 기획을 구현 가능한 범위로 정리

초기 AI 기술 검토를 바탕으로 기능명세서와 WBS 초안을 잡았습니다. 사용자 전신 사진을 바로 합성하는 방식이나 정밀 3D 시뮬레이션은 6주 일정 안에 품질을 보장하기 어렵다고 판단해 초기에는 2D 아바타·착장 에셋 중심으로 범위를 좁혔고, 이후 후보 모델 비교 평가를 거치면서 이미지 생성 API 기반 가상 피팅으로 구현 방향을 구체화했습니다.

- 기능별 우선순위와 사용자 흐름, AI 입출력 규격 및 호출 실패 시 대체 경로를 명세서에 함께 적었습니다.
- FE 3명·BE 3명·AI 1명의 작업 선후 관계와 통합 일정을 WBS로 정리하고, Discord–GitLab 알림 채널을 연결해 변경 내역을 공유했습니다.

근거: [개인 기획 단계 평가자료](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/01_%EC%A4%91%EA%B0%84%ED%8F%89%EA%B0%801/15%EA%B8%B0_%EA%B3%B5%ED%86%B5_D105_%EC%9E%84%ED%9A%A8%EB%AF%BC_Sub1_%ED%8F%89%EA%B0%80%EC%9E%90%EB%A3%8C.md), [Notion 팀 역할·일정](https://app.notion.com/p/bde35a4f3ca682918d5401cbc2945ecf).

## 2. 가상 피팅 모델을 고르기 위한 평가 도구 구축 · 7월 하순

같은 아바타와 의상 입력으로 여러 생성 모델을 돌려 본 뒤, 모델명을 가린 채 모든 쌍을 맞비교할 수 있는 웹 평가 도구를 직접 만들었습니다. 단순 선호 투표만 받으면 왜 좋은지 알기 어려워 의류 보존·체형 보존·자연스러움·결함 억제를 항목별로 따로 매기게 했습니다.

1차 평가에서 후보 7종 중 상위 4종을 추린 뒤, 2차 평가에서는 선택한 사이즈 실측치와 아바타 치수를 비교한 핏 표현, 상·하의 동시 조합, 착용컷 인물 오염 조건까지 넣어 팀원 7명이 총 16 Run·933표를 매겼고, 그 결과 품질과 속도가 가장 안정적이었던 Nano Banana 2를 최종 선정했습니다. 평가 설계와 도구 제작, 집계 분석은 제가 맡았고 933표는 팀원들이 함께 참여해 준 결과이며, 같은 생성물이 여러 쌍 비교에 반복 노출되는 방식이라 933개를 서로 독립인 표본으로 해석하지는 않았습니다.

근거: [최종 선정 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-07-29_AI_%EC%9D%B4%EB%AF%B8%EC%A7%80_%EB%AA%A8%EB%8D%B8_%EC%B5%9C%EC%A2%85_%EC%84%A0%EC%A0%95_%ED%9A%8C%EA%B3%A0.md).

## 3. 상품 데이터에서 추천 API까지 연결 · 7/31 ~ 8/4

수집한 의류 데이터를 정규화하고 이미지·사이즈 검수부터 S3 업로드, MySQL 적재, 임베딩 스냅샷 생성까지 이어지는 파이프라인을 구축했으며, 추천 API에서는 텍스트·이미지 임베딩 유사도에 조건 필터와 규칙 기반 코디 점수, 선택적 VLM 재정렬을 결합했습니다.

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

EC2 배포 연동에서는 상품 이미지 1,991건 업로드와 DB 시드 적재, 운영 DB에 들어간 실제 상품 ID 기준 스냅샷 재발행을 맡았습니다. 이때 임베딩 캐시 키에서 환경마다 바뀌는 상품 ID를 빼 두어 스냅샷을 다시 만들 때 외부 임베딩 API를 한 번도 다시 부르지 않도록 아꼈고, 서버 비밀값 관리와 전체 CI/CD 파이프라인은 인프라 담당 팀원과 역할을 나눴습니다. [배포 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-08-04_ai_ec2_deployment_retrospective.md)

## 4. 추천의 약점을 사람 판정으로 진단 · 8/5 ~ 8/6

오프라인 순위 지표만으로는 실제 사람이 보기에 “면접에 입고 갈 만한 옷인가”를 확인하기 어려워, 24개 상황(TPO) 쿼리와 FIT/UNFIT/UNSURE 판정 도구를 따로 만들어 돌려 보았습니다. 첫 판정 결과를 뜯어보니 첫 출근이나 면접, 겨울 데이트 같은 상황에서 유독 점수가 낮았습니다.

로직보다 캐주얼 위주로 치우친 옷 데이터가 원인임을 확인하고 상품 수를 1,991건에서 15,192건으로 넓히면서 상황 태그를 임베딩 입력과 추천 조건에 함께 반영했으며, 팀원 판정 1,440건(이전)과 1,680건(이후)을 비교해 평균 적합률이 0.7723에서 0.9267로 올라간 것을 확인했습니다.

| 작업 | 근거 |
| --- | --- |
| VLM TPO 태깅과 임베딩 입력 결합 | [ddc81c5](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/ddc81c5), [9f670f9](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/9f670f9) |
| 전후 평가 결과 고정 | [d382bc5](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/d382bc5) |
| 15k 배포 실행 기록 | [7006eaf](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/7006eaf) |
| 벡터 검색을 NumPy float64 행렬 연산으로 전환 | [da4d7d0](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/da4d7d0) |

상품 규모와 상황 태그, 검색 조건이 함께 바뀌었고 평가에 참여한 팀원 수도 6명에서 7명으로 달라졌기 때문에 모델 하나만 바꾼 개선 폭으로 보지는 않았습니다.

## 5. 품질과 운영 지연을 함께 다듬기 · 8/6 ~ 8/7

VLM 재정렬을 모든 요청에 항상 켜 두는 게 맞는지 확인하려고 ON/OFF 결과를 가린 채 비교해 보았더니, 전체 선호도는 ON 쪽이 높았지만 평균 응답 시간이 약 17배나 길었습니다. 앞단 검색 점수 차이만으로 호출을 생략해 보려던 가설은 실제 선호 이득과 상관이 낮아 버렸고, 평가에서 품질 차이가 작았던 면접·하객·데일리 키워드 질의에서만 재정렬을 생략하도록 규칙을 좁혀 넣었습니다.

| 작업 | 근거 |
| --- | --- |
| VLM ON/OFF 평가 도구와 72표 결과 | [673b74a](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/673b74a), [f718521](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/f718521) |
| 선택적 리랭크 게이트 | [4cfb814](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/4cfb814) |
| 스냅샷 로드 실패 시 60초 재시도 억제 | [ab62ec8](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/ab62ec8) |
| 리랭크 전체 대기 deadline (30초) | [ecd237c](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/ecd237c) |
| 가상 피팅 레퍼런스 오염 방지·자유 입력 가드 | [c33a76b](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/c33a76b), [0dfcebf](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/0dfcebf) |
| 착용 방식 enum을 자연어 지시문으로 변환 | [e36184e](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/e36184e) |

마지막 착용 옵션(`wearOptions`) 수정 회고에는 전체 테스트 232개 통과가 남아 있는데, 이는 8월 마감 당시 실행 기록이며 실제 배포 화면에서 넣어 입기·빼어 입기 생성 이미지를 눈으로 재확인하는 QA는 예정 상태로 남아 있었기 때문에 완료된 성과에서는 뺐습니다.
