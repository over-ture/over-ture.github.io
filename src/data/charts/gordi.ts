import type { BarsChart, DumbbellChart, SegmentsChart } from '../types';

/**
 * 출처: 팀 저장소 ai/eval/baselines/2026-08-06-tpo-2k-vs-15k-comparison.json
 * 쿼리별 fit_rate. 이전 값이 낮은 순서로 정렬했다.
 */
export const tpoChart: DumbbellChart = {
  kind: 'dumbbell',
  title: '상황(TPO) 쿼리별 적합률, 상품 데이터 확장 전후',
  note: '24개 상황 쿼리마다 추천 10건씩 팀원이 FIT / UNFIT으로 판정. 20개 상황 상승, 4개 소폭 하락 (가로축 0.4부터 시작)',
  beforeLabel: '이전 (1,991건, 6명)',
  afterLabel: '이후 (15,192건, 7명)',
  min: 0.4,
  max: 1,
  ticks: [0.4, 0.6, 0.8, 1],
  format: 'ratio',
  rows: [
    { label: '전체 (macro)', before: 0.7723, after: 0.9267, beforeText: '0.7723', afterText: '0.9267', showValues: true },
    { label: '인턴 첫 출근 · 여 상의', before: 0.4944, after: 0.9714 },
    { label: '겨울 데이트 · 남 상의', before: 0.4958, after: 0.9286 },
    { label: '면접 · 남 상의', before: 0.5389, after: 0.9857 },
    { label: '결혼식 하객 · 여 하의', before: 0.55, after: 0.8714 },
    { label: '스타트업 면접 · 여 상의', before: 0.5907, after: 0.8698 },
    { label: '명절 가족 모임 · 여 상의', before: 0.6333, after: 0.8714 },
    { label: '음악 페스티벌 · 남 상의', before: 0.7148, after: 0.9429 },
    { label: '소개팅 · 남 상의', before: 0.7185, after: 0.9 },
    { label: '저녁 데이트 · 여 상의', before: 0.75, after: 0.7286 },
    { label: '결혼식 하객 · 남 상의', before: 0.7593, after: 0.8857 },
    { label: '여름 여행 · 여 상의', before: 0.7653, after: 1 },
    { label: '한강 피크닉 · 여 상의', before: 0.769, after: 0.9429 },
    { label: '단풍 나들이 · 여 상의', before: 0.7857, after: 0.8714 },
    { label: '네트워킹 행사 · 남 상의', before: 0.7917, after: 0.9714 },
    { label: '생일파티 · 여 상의', before: 0.7949, after: 0.9571 },
    { label: '장마철 출퇴근 · 남 상의', before: 0.8, after: 0.7714 },
    { label: '학교 일상 · 여 하의', before: 0.8611, after: 1 },
    { label: 'MT · 남 상의', before: 0.9315, after: 0.8857 },
    { label: '학교 일상 · 남 상의', before: 0.95, after: 1 },
    { label: '전시 관람 · 여 하의', before: 0.9595, after: 0.9714 },
    { label: '여름 여행 · 남 하의', before: 0.9648, after: 0.9857 },
    { label: '팀 발표 · 남 하의', before: 0.9667, after: 0.9286 },
    { label: '헬스장 · 남 상의', before: 0.9667, after: 1 },
    { label: '러닝 · 여 하의', before: 0.9833, after: 1 },
  ],
};

/** 출처: 팀 저장소 docs/ai/2026-07-29 이미지 모델 최종 선정 회고 */
export const modelEvalChart: BarsChart = {
  kind: 'bars',
  title: '가상 피팅 이미지 모델 블라인드 평가 (종합점수)',
  note: '같은 아바타·의상 입력으로 생성한 결과를 모델명을 가린 채 비교. 2차에는 동적 핏, 상·하의 조합, 착용컷 인물 오염 조건 추가 (팀원 7명 내부 평가)',
  max: 100,
  unit: '점',
  panels: [
    {
      title: '1차 · 후보 7개 (735표)',
      highlightLabel: '2차 진출',
      restLabel: '제외',
      rows: [
        { label: 'GPT Image 2', value: 68.4, highlight: true },
        { label: 'Nano Banana 2 Lite', value: 67.7, highlight: true },
        { label: 'Nano Banana 2', value: 67.6, highlight: true },
        { label: 'FLUX.2 Max', value: 61.5, highlight: true },
        { label: 'Grok Imagine Quality', value: 55.2 },
        { label: 'MAI Image 2.5 Pro', value: 53.8 },
        { label: 'Krea 2 Medium', value: 11.0 },
      ],
    },
    {
      title: '2차 · 후보 4개 (198표)',
      highlightLabel: '선정',
      restLabel: '그 외',
      rows: [
        { label: 'Nano Banana 2', value: 72.7, highlight: true },
        { label: 'GPT Image 2', value: 52.5 },
        { label: 'Nano Banana 2 Lite', value: 50.6 },
        { label: 'FLUX.2 Max', value: 44.5 },
      ],
    },
  ],
};

/** 출처: 팀 저장소 ai/eval/baselines/2026-08-06-vlm-ab-onoff-results.json */
export const vlmVotesChart: SegmentsChart = {
  kind: 'segments',
  title: 'VLM 재정렬 ON / OFF 블라인드 선호',
  note: '6명 × 12개 쿼리 = 72표. 무승부를 뺀 ON 선호율 35 / 54 = 64.8%',
  unit: '표',
  parts: [
    { label: 'VLM ON 선호', value: 35, tone: 'a' },
    { label: '무승부', value: 18, tone: 'neutral' },
    { label: 'VLM OFF 선호', value: 19, tone: 'b' },
  ],
};

/**
 * 상세 페이지 03 트러블슈팅용 축약판.
 * 전체, 이전 값이 가장 낮던 6개, 내려간 4개만 남긴다. 나머지 14개는 모두 오른 상황이다.
 */
const tpoFocusLabels = [
  '전체 (macro)',
  '인턴 첫 출근 · 여 상의',
  '겨울 데이트 · 남 상의',
  '면접 · 남 상의',
  '결혼식 하객 · 여 하의',
  '스타트업 면접 · 여 상의',
  '명절 가족 모임 · 여 상의',
  '저녁 데이트 · 여 상의',
  '장마철 출퇴근 · 남 상의',
  'MT · 남 상의',
  '팀 발표 · 남 하의',
];

export const tpoChartFocus: DumbbellChart = {
  ...tpoChart,
  title: '상황(TPO) 쿼리별 적합률: 가장 낮던 6개와 내려간 4개',
  note: '24개 상황 × 추천 10건을 팀원이 FIT / UNFIT으로 판정. 20개 상승, 4개 소폭 하락. 표시하지 않은 14개는 모두 상승 (가로축 0.4부터 시작)',
  rows: tpoFocusLabels.map((label) => tpoChart.rows.find((r) => r.label === label)!),
};
