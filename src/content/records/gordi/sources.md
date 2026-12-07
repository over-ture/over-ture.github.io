---
title: "수치와 출처"
label: "수치와 출처"
order: 4
---

정리일: 2026-11-26 · 코드 확인 기준: [`0a4afd4`](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/0a4afd481db586639e0c66f14f7a3a45bb277b40) (2026-08-07). 아래 GitLab 파일 링크는 해당 커밋 시점에 고정해 두었으며 열람에는 팀 저장소 권한이 필요합니다.

## 확인한 자료의 범위

- 팀 Notion에 남아 있는 역할·일정 기록이 7월 말 시점이라, 그 이후에 붙인 기능과 개선 내역은 실제 커밋과 8월 회고 문서를 기준으로 맞췄습니다.
- 프로젝트 기간(2026-07-09 ~ 08-10)은 팀 저장소 첫 커밋일과 최종 발표일을 기준으로 적었습니다.
- 초기 기획 단계에서 검토만 하고 접었던 3D 아바타 표현은 빼고, 실제 서비스에 구현된 2D 아바타 프리셋과 이미지 생성 API 경로만 정리했습니다.
- 성능과 테스트 수치는 프로젝트 마감 당시(2026년 8월) 저장소와 회고 문서에 남겨 둔 실행 기록 기준입니다.

## TPO 적합률

원본: [전후 비교 JSON](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/ai/eval/baselines/2026-08-06-tpo-2k-vs-15k-comparison.json), [집계 코드](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/ai/app/recommendation/tpo_eval.py).

| 구분 | 이전 | 이후 |
| --- | ---: | ---: |
| 서비스 카탈로그 | 1,991건 | 15,192건 |
| 쿼리 | 24개 | 24개 |
| 평가자 | 6명 | 7명 |
| 판정 | 1,440건 | 1,680건 |
| macro fit rate | 0.7723 | 0.9267 |
| UNFIT 판정 | 308건 | 121건 |

적합률은 `FIT / (FIT + UNFIT)`로 계산하고 애매한 항목(`UNSURE`)은 분모에서 뺐으며, 평가자별 비율을 쿼리마다 먼저 평균 낸 뒤 24개 쿼리를 다시 평균 낸 값이 macro 적합률입니다.

전후 차이는 0.1544(약 15.4%p)이며 발표 자료의 `0.772 → 0.927`은 소수점 셋째 자리에서 반올림한 값입니다. 부적합(`UNFIT`) 건수가 308건에서 121건으로 줄었지만 참여 인원이 늘어 전체 판정 모수가 달라졌기 때문에 단순 오류율 감소 수치로는 적지 않았고, 상품 보강·상황 태깅·추천 조건 수정을 한꺼번에 적용한 전후 비교라 개별 요소만의 단독 효과로 쪼개어 해석하지는 않았습니다.

## 이미지 모델 최종 평가

원본: [2026-07-29 최종 선정 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-07-29_AI_%EC%9D%B4%EB%AF%B8%EC%A7%80_%EB%AA%A8%EB%8D%B8_%EC%B5%9C%EC%A2%85_%EC%84%A0%EC%A0%95_%ED%9A%8C%EA%B3%A0.md).

- 1차: 후보 7개 모델, 8 Run, 735표
- 2차: 후보 4개 모델, 8 Run, 198표 (합계 16 Run · 933표, 팀원 7명 참여)
- 2차 1위(Nano Banana 2): 종합 72.7점, 맞비교 선호도 67.2%, 세부 품질 평균 4.05/5
- 2차 2위(GPT Image 2): 종합 52.5점 (1위와 20.2점 차이)
- 선정 모델의 2차 평균 생성 시간은 22.5초였고 8회 호출 모두 성공했으나, 소규모 선정 실험 기록이라 운영 환경 가용성 지표와는 구분했습니다.

발표 요약본에 남아 있던 **84표·79.6점**은 투표 도중에 뽑았던 중간 집계라 대표 수치에서 제외하고 버전 관리된 최종 선정 회고 스냅샷을 기준으로 삼았습니다.

## VLM 적용 여부 평가

원본: [ON/OFF 집계 JSON](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/ai/eval/baselines/2026-08-06-vlm-ab-onoff-results.json), [선택적 적용 검증](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-08-06_vlm_rerank_selective_gating.md).

팀원 6명이 12개 쿼리를 비교해 총 72표를 모았고 결과는 ON 35승, OFF 19승, 무승부 18표였습니다. 무승부를 뺀 ON 선호 비율은 `35 / 54 = 64.8%`(평균 지연 ON 10,656ms vs OFF 625ms)이며, 선택적 생략 규칙으로 약 25% 호출을 줄일 수 있다는 계산은 평가 쿼리 12개 중 3개가 생략 조건에 해당한다는 뜻이어서 실제 운영 트래픽 절감 실측치와는 구분해 두었습니다.

## 성능·운영 기록

| 항목 | 출처 | 측정 범위 |
| --- | --- | --- |
| 검색 250ms → 25ms, 일반 필터 88ms → 13ms | [발표용 구축 정리 §⑤](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/%EB%B0%9C%ED%91%9C%EC%9E%90%EB%A3%8C%EC%9A%A9_AI_%EA%B8%B0%EB%8A%A5_%EA%B5%AC%EC%B6%95_%EC%A0%95%EB%A6%AC.md), [변경 커밋](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/da4d7d0) | 로컬 벡터 검색 단계 측정값 (전체 API 응답 시간 아님) |
| 임베딩 API 호출 0회 | [EC2 배포 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-08-04_ai_ec2_deployment_retrospective.md) | 1,991건 스냅샷 재발행 시 기존 입력 해시 캐시 재사용 |
| 212.74초 대기와 30초 종료 시한 | [장애 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-08-07_vlm_rerank_hang_incident.md) | 재정렬 단계 대기 상한 (실행 중 스레드는 자연 종료) |
| 테스트 232개 통과 | [wearOptions 수정 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-08-07_tryon_wear_options_prompt_fix.md) | 2026-08-07 당시 실행 기록 |

초기 기록에 있던 리랭크 `35.1초 → 9.5초` 단축 수치는 비교 도중 후보 수가 5개에서 20개로 함께 바뀐 상태여서 같은 조건의 응답 시간 개선율로는 쓰지 않았고, 문서마다 달랐던 중간 집계나 모델 식별자는 최종 선정 회고와 실제 코드 설정값을 기준으로 통일했습니다.
