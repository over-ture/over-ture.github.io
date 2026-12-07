import type { DumbbellChart, MetersChart } from '../types';

/** 출처: DevLink_server PR #98, #110 의 측정 기록 */
export const recommendChart: DumbbellChart = {
  kind: 'dumbbell',
  title: '담당 에이전트 추천, 결정 모델 도입 전후',
  note: '직접 만든 평가셋에 타사 모델 독립 판정을 거쳐 채점한 값이며, 실제 팀 운영 로그로는 아직 측정하지 않았습니다.',
  beforeLabel: '도입 전 (토큰 일치)',
  afterLabel: '도입 후 (결정 모델 보강)',
  min: 0,
  max: 1,
  ticks: [0, 0.25, 0.5, 0.75, 1],
  format: 'percent',
  rows: [
    { label: '첫 평가 세트 정답', before: 19 / 39, after: 1, beforeText: '19/39', afterText: '39/39', showValues: true },
    { label: '역할 태그 판정 정답', before: 108 / 253, after: 243 / 253, beforeText: '108/253', afterText: '243/253', showValues: true },
    { label: '담당이 있는 질문에서 담당을 찾음', before: 8 / 35, after: 1, beforeText: '8/35', afterText: '35/35', showValues: true },
  ],
};

/** 출처: DevLink_client 각 PR에 남긴 측정값 */
export const timeChart: MetersChart = {
  kind: 'meters',
  title: '대기·실행 시간, 개선 전후',
  note: '막대는 이전 값을 100%로 두었을 때 이후 값의 비율이며, 범위로 기록된 값은 중간값 기준으로 계산했습니다.',
  beforeLabel: '이전',
  afterLabel: '이후',
  rows: [
    { label: 'Windows Codex의 다음 턴 대기', before: '78~86초 (평균 83초)', after: '3~5초', ratio: 4 / 83 },
    { label: '프롬프트 훅 지연', before: '1.6~1.7초', after: '36~39ms', ratio: 0.0375 / 1.65 },
    { label: 'Rust 전체 테스트', before: '약 19분', after: '약 1.5분', ratio: 1.5 / 19 },
  ],
};
