---
title: "문제 해결 사례"
label: "문제 해결"
order: 2
---

## 1. 순위를 잘 매겨도 면접에 입을 옷이 나오지 않았다

**문제.** 1,991건 카탈로그에서 전체 TPO macro 적합률은 0.7723이었지만 첫 출근 0.49, 남성 면접 0.54, 겨울 데이트 0.50 수준이었습니다. 순위 지표만 보면 어느 상황에 실패하는지 드러나지 않았습니다.

**접근.** 24개 상황 쿼리마다 추천 10건을 팀원이 직접 판정하도록 했습니다. 캐주얼 중심의 재고와 부족한 TPO 신호를 함께 개선하기 위해 상황 균형 수집, VLM 태깅, 태그를 포함한 재임베딩과 /rank 조건 반영을 진행했습니다.

**결과.** 서비스 카탈로그 15,192건에서 macro 적합률 0.9267을 기록했습니다. 전후 판정은 6명 × 24 × 10 = 1,440건과 7명 × 24 × 10 = 1,680건입니다. 평가는 같은 쿼리 구성을 쓰지만 평가자 수와 여러 파이프라인 요소가 함께 달라져, 인과를 특정 변경 하나에 귀속하지 않습니다.

**배운 점.** 추천 실패가 모델의 순위 문제가 아니라 후보 데이터의 범위 문제일 수 있습니다. 전체 평균 외에 사용자 상황별 지표를 봐야 했습니다.

근거: [전후 집계 JSON](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/ai/eval/baselines/2026-08-06-tpo-2k-vs-15k-comparison.json), [TPO 배포 기록](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/tpo-15k-deployment-plan.md).

## 2. 15k 검색을 빠르게 하되 추천 점수는 유지해야 했다

**문제.** 순수 Python 내적 루프가 카탈로그 확장 후 지연 요인이 됐습니다.

**변경.** 성별·카테고리·예산 필터 후 NumPy float64 행렬 연산으로 유사도를 계산하도록 바꿨습니다. 스냅샷과 API 계약은 유지했습니다.

| 로컬 측정 케이스 | 변경 전 | 변경 후 |
| --- | ---: | ---: |
| 15k 규모, 성별 필터만 적용한 기록상 최악 케이스 | 250ms | 25ms |
| 카테고리·예산 필터 적용 | 88ms | 13ms |

기록상 오프라인 recall·nDCG·pairwise 지표는 쿼리별로 동일했습니다. 이 숫자는 검색 단계의 로컬 측정치이며, 외부 API를 포함한 전체 추천 응답 지연이나 운영 p95가 아닙니다.

근거: [구현 da4d7d0](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/da4d7d0), [측정 회고 §⑤](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/%EB%B0%9C%ED%91%9C%EC%9E%90%EB%A3%8C%EC%9A%A9_AI_%EA%B8%B0%EB%8A%A5_%EA%B5%AC%EC%B6%95_%EC%A0%95%EB%A6%AC.md).

## 3. fallback이 있는데도 212초를 기다렸다

**증상.** VLM 판정 1건이 비정상 응답으로 실패했고, 규칙 점수로 전환된 결과는 반환됐지만 리랭크에 212.74초가 걸렸습니다.

**원인 분석.** 개별 HTTP read timeout이 있어도 전체 작업의 종료 시한은 없었습니다. 당시 회고는 반복 수신된 연결 유지용 내용이 read timeout을 계속 갱신했을 가능성을 원인으로 추정했습니다. 모든 병렬 판정의 종료를 기다리던 구조도 지연을 키웠습니다.

**해결.** /rank와 /search 리랭크 웨이브에 기본 30초 wall-clock deadline을 두고, 초과 판정은 규칙 점수를 유지하도록 했습니다. 실패 수와 시간 초과 수를 분리하고 비-JSON 응답 진단 정보를 보강했습니다.

**남은 한계.** deadline은 호출자 대기를 제한하지만 이미 실행 중인 스레드를 강제로 중단하지 않습니다. 쿼리 임베딩 등 다른 단계도 포함하는 전체 요청 SLA로 해석할 수 없습니다.

근거: [장애 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-08-07_vlm_rerank_hang_incident.md), [구현 ecd237c](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/ecd237c).

## 4. 성공만 캐시하니 실패할 때마다 큰 파일을 다시 읽었다

**증상.** 15k 배포 직후 스냅샷을 로드하지 못하고 요청마다 큰 JSON을 다시 파싱해 Spring 호출 타임아웃이 이어졌습니다.

**원인.** 백엔드 규약에 따라 이미지 경로가 절대 URL에서 S3 객체 키로 바뀌었지만 스냅샷 검증은 이를 거부했습니다. 성공 결과를 저장하는 lru_cache는 예외를 캐시하지 않아 약 372MB 스냅샷 파싱 비용이 매번 발생했습니다.

**해결.** 객체 키를 허용하도록 계약을 맞추고, 로드 실패 후 60초 동안 재시도를 억제해 즉시 baseline으로 전환했습니다.

**배운 점.** fallback 경로 자체도 빠르고 저렴해야 합니다. 소비자의 검증 규칙까지 확인해야 파트 간 데이터 계약 변경이 끝납니다.

근거: [구현 ab62ec8](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/ab62ec8), [런타임 코드 매핑](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/AI_%EA%B8%B0%EB%8A%A5_%EC%BD%94%EB%93%9C_%EB%A7%A4%ED%95%91_%EB%9F%B0%ED%83%80%EC%9E%84_%EC%84%9C%EB%B9%84%EC%8A%A4.md).

## 5. DB를 옮겼을 뿐인데 임베딩을 전부 다시 계산할 뻔했다

**문제.** 재사용 키가 (product_id, input_sha256)여서 EC2 DB에서 상품 ID가 바뀌자 동일 입력도 캐시 미스가 됐습니다.

**해결.** 모델·차원·문서·이미지 내용을 포괄하는 입력 해시만으로 임베딩을 재사용하고, 스냅샷의 상품 ID는 대상 DB에 맞춰 다시 발행했습니다.

**결과.** 1,991건 스냅샷 재발행 시 임베딩 API 호출 0회를 기록했습니다. 임베딩 재호출을 피한 결과이며 DB·저장소·파일 처리 비용까지 0이라는 뜻은 아닙니다.

근거: [구현 53428fe](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/53428fe), [EC2 배포 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-08-04_ai_ec2_deployment_retrospective.md).

## 6. 자연어로는 되던 넣어 입기가 UI 선택에서는 반영되지 않았다

**증상.** 자유 입력에 “셔츠 넣어입기”라고 쓰면 반영됐지만 UI에서 같은 선택을 보내면 잘 반영되지 않았습니다.

**원인.** wearOptions가 “top tuck=TUCKED” 같은 enum 나열로 들어갔습니다. 모델에 전달되는 최종 표현이 자연어 요청과 달랐고, 테스트도 실제 백엔드에 없는 FULL_TUCK 값을 쓰고 있었습니다.

**해결.** TUCKED·UNTUCKED·OPEN·CLOSED·NORMAL·ROLLED 6개 값을 구체적 착용 지시문으로 변환했습니다. 프롬프트의 필수 지시와 최종 확인에 반영하고, 테스트 입력을 실제 TUCKED 계약으로 교정했습니다.

**검증 범위.** 2026-08-07 기록상 전체 232개 테스트 통과. 실제 이미지에서 넣입/빼입이 개선됐는지 확인하는 배포 QA는 당시 예정 상태여서 완료로 쓰지 않았습니다.

근거: [수정 회고](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-08-07_tryon_wear_options_prompt_fix.md), [구현 e36184e](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/commit/e36184e).

## 7. 비싼 모델을 언제 쓰지 않을지 결정했다

VLM ON은 72표에서 35승·19패·18무로 선호됐지만 평균 지연이 OFF의 약 17배였습니다. 검색 점수 분포로 효과를 예측하는 가설을 검증했으나 선호 순이득과의 상관이 약해 기각했습니다.

관측상 이득이 작았던 면접·하객·데일리 키워드에만 좁은 생략 규칙을 적용하고, 이미지 질의는 리랭크를 유지했습니다. 설정으로 always 모드에 되돌릴 수 있게 했습니다.

12개 평가 쿼리 중 3개에서 호출 생략이 예상되어 **약 25% 절감은 해당 평가셋 기준 추정치**입니다. 전체 서비스 비용 절감 실측이나 게이트 적용 후 품질 검증 결과로 쓰지 않습니다. 쿼리당 6명이라는 작은 표본과 키워드 과적합 가능성이 남아 있습니다.

근거: [72표 집계](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/ai/eval/baselines/2026-08-06-vlm-ab-onoff-results.json), [게이팅 검증 기록](https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40/docs/ai/2026-08-06_vlm_rerank_selective_gating.md).
