/** 수치 하나. basis에는 분모·집단·측정 조건을 적는다. */
export interface Metric {
  value: string;
  label: string;
  basis?: string;
  /** 이 수치를 어떻게·왜 만들었는지 한 줄 (성과 구역) */
  how?: string;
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

/** 산출물·근거 링크. href가 없으면 이름표만 보인다 */
export interface Output {
  label: string;
  href?: string;
}

export interface Build {
  title: string;
  /** 한 일 한 줄 */
  what: string;
  /** 왜 이렇게 했는지 (기술 선택 이유 포함) */
  why: string;
  /** 어떻게 했는지 2~3줄 */
  how?: string[];
  /** 산출물 (화면·도식·PR·규격 파일) */
  outputs?: Output[];
  /** 카드 위쪽 그림. 누르면 원본이 새 탭으로 열린다 */
  figure?: Figure;
  /** 그림이 없을 때 그림 자리에 넣는 묶음 도식. badge가 없으면 items 개수를 보여 준다 */
  groups?: { label: string; badge?: string; items: string[] }[];
}

/** 검토한 대안 하나. picked가 채택안이다 */
export interface CaseOption {
  name: string;
  verdict: string;
  picked?: boolean;
}

export interface Case {
  title: string;
  symptom: string;
  cause: string;
  /** '원인' 대신 쓸 이름표 (예: '검토한 가설') */
  causeLabel?: string;
  /** 검토한 대안과 버린 이유 */
  options?: CaseOption[];
  action: string;
  result: string;
  compare?: Compare;
  chart?: Chart;
  /** 이슈·PR 링크 */
  refs?: Output[];
}

/** 01 개요 */
export interface Overview {
  background: string;
  goal: string;
  /** 서비스 주요 기능 3~5개 */
  features: string[];
}

/** 구조 안에서 누가 맡았는지 (02 내가 한 일 맨 위 한 줄 도식) */
export interface ScopeItem {
  name: string;
  detail: string;
  owner: 'mine' | 'shared' | 'team' | 'external';
}

/** AI 활용 3칸 */
export interface AiSplit {
  delegated: string[];
  decided: string[];
  verified: string[];
}

/** 05 회고 3칸 */
export interface Retro {
  learned: string[];
  lacking: string[];
  next: string[];
}

/** 대외 성과 (공개·수상·발표) */
export interface Achievement {
  label: string;
  text: string;
  href?: string;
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
  /** 검색·공유용 설명 (meta description). 화면에는 나오지 않는다 */
  summary: string;
  period: string;
  course: string;
  award?: string;
  team?: string;
  role: string;
  /** 홈 카드에 나오는 기술 이름 */
  stack: string[];
  /** 홈 카드에 나오는 대표 수치. 앞의 2개만 보인다 */
  headline: Metric[];

  /** 01 개요 */
  overview: Overview;
  /** 대표 이미지. 없으면 architecture.figure를 쓴다 */
  hero?: Figure;
  /** 홈 카드용 경량 정적 썸네일 (미지정 시 hero 사용) */
  thumb?: Figure;
  /** 구조도를 대표 이미지로 쓸 때 */
  architecture?: { figure: Figure };

  /** 02 내가 한 일 */
  scopeMap?: ScopeItem[];
  builds: Build[];
  aiSplit?: AiSplit;

  /** 03 트러블슈팅 */
  cases: Case[];

  /** 04 성과 */
  results: Metric[];
  charts?: Chart[];
  figures?: Figure[];
  achievements?: Achievement[];

  /** 05 회고 */
  retro?: Retro;
  links: ProjectLink[];

  /** 아직 없는 자료. 개발 서버에서만 보인다 */
  todo: string[];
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
  /** 지금 할 수 있는 일. 경험 서술이 아니라 "~ 가능"으로 끝낸다 */
  points?: string[];
}
