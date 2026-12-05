/** 수치 하나. basis에는 분모·집단·측정 조건을 적는다. */
export interface Metric {
  value: string;
  label: string;
  basis?: string;
}

/** 두 값의 비교. 기본 이름표는 '전'과 '후'다. */
export interface Compare {
  label: string;
  before: string;
  after: string;
  beforeLabel?: string;
  afterLabel?: string;
  basis?: string;
}

export interface Build {
  title: string;
  what: string;
  why: string;
  tech: string[];
  figure?: Figure;
}

export interface Case {
  title: string;
  symptom: string;
  cause: string;
  /** '원인' 대신 쓸 이름표 (예: '검토한 가설') */
  causeLabel?: string;
  action: string;
  result: string;
  compare?: Compare;
  chart?: Chart;
}

export interface Figure {
  /** public/ 아래 경로. '/images/...' 형태 */
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectLink {
  label: string;
  href: string;
  /** ssafy: SSAFY 계정으로 로그인해야 열린다 */
  access: 'public' | 'ssafy';
}

export interface Project {
  slug: string;
  order: number;
  /** false면 홈에서 작은 카드로 보인다 */
  featured: boolean;
  title: string;
  tagline: string;
  summary: string;
  period: string;
  course: string;
  award?: string;
  team?: string;
  role: string;
  scope: string[];
  /** 팀원 작업과의 경계 */
  boundary?: string;
  stack: string[];
  /** 홈 카드에 나오는 대표 수치 3개 */
  headline: Metric[];
  problem: string[];
  question?: string;
  architecture?: {
    figure?: Figure;
    diagram?: string;
    note?: string;
  };
  builds: Build[];
  cases: Case[];
  results: Metric[];
  figures?: Figure[];
  /** 결과 구역에 넣는 차트 */
  charts?: Chart[];
  limits: string[];
  retro?: string[];
  hero?: Figure;
  /** 홈 카드용 경량 정적 썸네일 (미지정 시 hero 사용) */
  thumb?: Figure;
  links: ProjectLink[];
  /** 아직 없는 자료. 개발 서버에서만 보인다 */
  todo: string[];
  /** PPTX 슬라이드 흐름용 요약/기술선택이유/AI활용 */
  slideSummary?: SlideSummary;
  techReasons?: TechReason[];
  aiUsage?: AiUsage;
}

export interface TechReason {
  name: string;
  reason: string;
}

export interface SummaryPoint {
  lead: string;
  text: string;
}

export interface SlideSummary {
  features: SummaryPoint[];
  troubleshooting: SummaryPoint[];
  outcome: SummaryPoint[];
  aiNote?: SummaryPoint[];
}

export interface AiUsage {
  where: string;
  fixed: string;
  verified: string;
  impact: string;
}

export type ProjectSlug = 'onmaum' | 'gordi' | 'devlink';

/** 전후 비교 (항목마다 두 점을 선으로 잇는다) */
export interface DumbbellChart {
  kind: 'dumbbell';
  title: string;
  note?: string;
  beforeLabel: string;
  afterLabel: string;
  /** 축 범위와 눈금. 값은 0~1 비율로 적는다 */
  min: number;
  max: number;
  ticks: number[];
  /** ratio는 0.93, percent는 93%로 표기한다 */
  format: 'ratio' | 'percent';
  rows: {
    label: string;
    before: number;
    after: number;
    /** 표와 툴팁에 쓸 원래 표기 (예: 19/39) */
    beforeText?: string;
    afterText?: string;
    /** 이름 아래에 전후 값을 직접 적는다 */
    showValues?: boolean;
  }[];
}

/** 순위 막대. 강조할 막대만 색을 쓰고 나머지는 회색 */
export interface BarsChart {
  kind: 'bars';
  title: string;
  note?: string;
  max: number;
  unit: string;
  panels: {
    title: string;
    highlightLabel: string;
    restLabel: string;
    rows: { label: string; value: number; highlight?: boolean }[];
  }[];
}

/** 전체 하나를 몇 부분으로 나눈 막대 */
export interface SegmentsChart {
  kind: 'segments';
  title: string;
  note?: string;
  unit: string;
  parts: { label: string; value: number; tone: 'a' | 'neutral' | 'b' }[];
}

/** 이전 값을 100%로 두고 이후 값의 비율을 보여 주는 막대 목록 */
export interface MetersChart {
  kind: 'meters';
  title: string;
  note?: string;
  beforeLabel: string;
  afterLabel: string;
  rows: { label: string; before: string; after: string; ratio: number }[];
}

export type Chart = DumbbellChart | BarsChart | SegmentsChart | MetersChart;

/** 기술별 숙련도 (점 5개 척도) */
export interface SkillLevel {
  category?: string;
  name: string;
  level: 1 | 2 | 3 | 4 | 5;
  max?: number;
  note?: string;
}
