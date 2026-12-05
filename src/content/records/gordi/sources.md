---
title: "수치와 출처"
label: "수치와 출처"
order: 4
---

정리일: 2026-11-26. 코드 확인 기준: [`0a4afd4`](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/0a4afd481db586639e0c66f14f7a3a45bb277b40) (2026-08-07). 아래 GitLab 파일 링크는 이 커밋에 고정했습니다. 접근에는 원본 프로젝트 권한이 필요할 수 있습니다.

## 확인한 자료의 범위

- 팀 Notion의 역할·평가 일정 기록과 코드, 8월 회고 문서를 대조했습니다. Notion 기록은 2026-07-31 시점이라 이후 구현은 코드와 회고를 우선했습니다.
- 프로젝트 기간(2026-07-09 ~ 08-10)은 팀 저장소 첫 커밋일과 최종평가 발표일을 기준으로 적었습니다.
- 초기 기획의 3D 표현·미구현 상태를 현재 기능으로 옮기지 않고, 구현에 있는 2D 아바타 프리셋·이미지 생성 경로로 설명했습니다.
- 제품 코드·모델·배포를 이번 문서 작업에서 다시 실행하지 않았습니다. 성능과 테스트 수치는 당시 기록이며, 이번 검증은 문서의 수치·출처·링크·변경 범위에 한정합니다.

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

FIT / (FIT + UNFIT)로 계산하며 UNSURE는 분모에서 제외합니다. 평가자별 판정 비율을 쿼리별로 평균하고, 그 쿼리별 비율을 다시 평균한 값이 macro입니다.

차이는 0.1544, 즉 약 15.4%p입니다. 발표 요약의 0.772 → 0.927은 반올림한 표현입니다. UNFIT 건수의 약 61% 감소는 평가 판정 총수가 달라 직접적인 오류율 감소로 쓰지 않았습니다. 같은 쿼리의 전후 관찰 비교이며 카탈로그 확장·TPO 태그·추천 조건을 각각 분리한 실험이 아닙니다.

## 이미지 모델 최종 평가

원본: [2026-07-29 최종 선정 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-07-29_AI_%EC%9D%B4%EB%AF%B8%EC%A7%80_%EB%AA%A8%EB%8D%B8_%EC%B5%9C%EC%A2%85_%EC%84%A0%EC%A0%95_%ED%9A%8C%EA%B3%A0.md).

- 1차: 7개 모델, 8 Run, 735표.
- 2차: 4개 모델, 8 Run, 198표.
- 합계: 16 Run, 933표, 기록된 평가자 7명.
- 2차 Nano Banana 2: 종합 72.7, 선호도 67.2%, 품질 평균 4.05/5.
- 2차 2위: GPT Image 2, 종합 52.5. 점수 차이 20.2.
- 선정 모델의 2차 평균 생성시간 22.5초, 해당 모델의 2차 호출은 8/8 성공. 작은 실험의 결과이며 운영 가용성 수치가 아닙니다.

발표용 요약에 남은 **84표·79.6점**은 중간 집계라 대표 성과에서 사용하지 않았습니다. 2차 모델당 품질 기록 99개는 동일 평가자·Run의 반복 노출을 포함하며 독립 군집 단위는 33개입니다. 후속 라이브 투표가 아닌 회고의 버전 관리된 최종 스냅샷을 따릅니다.

## VLM 적용 여부 평가

원본: [ON/OFF 집계 JSON](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/ai/eval/baselines/2026-08-06-vlm-ab-onoff-results.json), [선택적 적용 검증](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-08-06_vlm_rerank_selective_gating.md).

6명 × 12쿼리 = 72표. ON 35승, OFF 19승, 무승부 18표. 무승부를 뺀 ON 선호율은 35 / 54 = 64.8%입니다. 전체 72표에서 64.8%가 ON을 선택했다는 뜻은 아닙니다. 평균 지연은 ON 10,656ms, OFF 625ms입니다.

선택적 게이트의 약 25% 호출 절감은 12개 평가 쿼리 중 3개를 생략한다는 추정입니다. 적용 후 운영 효과의 실측치로 쓰지 않습니다.

## 성능·운영 기록

| 주장 | 출처 | 적용 범위 |
| --- | --- | --- |
| 검색 250ms → 25ms, 일반 88ms → 13ms | [발표용 구축 정리 §⑤](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/%EB%B0%9C%ED%91%9C%EC%9E%90%EB%A3%8C%EC%9A%A9_AI_%EA%B8%B0%EB%8A%A5_%EA%B5%AC%EC%B6%95_%EC%A0%95%EB%A6%AC.md), [변경 커밋](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/da4d7d0) | 로컬 검색 단계. 운영 전체 API 지연 아님 |
| 임베딩 API 호출 0회 | [EC2 배포 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-08-04_ai_ec2_deployment_retrospective.md) | 1,991건 스냅샷 재발행, 기존 체크포인트 재사용 |
| 212.74초 대기와 30초 deadline | [장애 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-08-07_vlm_rerank_hang_incident.md) | 리랭크 단계 한도. 실행 중 스레드는 자연 종료 |
| 테스트 232개 통과 | [wearOptions 수정 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-08-07_tryon_wear_options_prompt_fix.md) | 2026-08-07 기록. 이번 작업에서 재실행하지 않음 |

리랭크 35.1초 → 9.5초 기록은 후보 수가 5개에서 20개로 달라 동일 작업량 비교가 아닙니다. 이를 서비스 전체 응답시간 개선율로 쓰지 않았습니다. 자료에서 함께 발견한 중간 집계와 모델 ID 차이는 최종 선정 회고·코드 설정을 우선해 정리했습니다.
