import type { Metric } from './types';

/**
 * 프로필과 홈 화면 문안.
 * 빈 문자열이나 빈 배열로 둔 항목은 배포본에 나오지 않는다.
 */
export const profile = {
  name: '임효민',
  role: 'AI Engineer',
  updated: '2026.12',

  slogan: '모델을 바꾸기 전에 평가 기준부터 만드는 AI 엔지니어',
  /** slogan 안에서 강조할 구절 (그대로 포함되어 있어야 한다) */
  sloganHighlight: '평가 기준부터',
  intro:
    '데이터 구축과 모델 학습·평가부터 서비스 연동, AI Agent 도구(MCP)까지 세 번의 팀 프로젝트에서 AI 파트를 맡았습니다.',

  links: {
    github: 'https://github.com/over-ture',
    email: 'gyals7056@gmail.com',
    resume: '',
  },

  education: [
    {
      period: '2026',
      title: '삼성 청년 SW·AI 아카데미 (SSAFY) 15기',
      note: '공통·특화·자율 팀 프로젝트 3회에서 AI 파트 담당',
    },
    {
      period: '2023',
      title: '동의대학교 졸업',
      note: '신소재공학부 금속소재공학 전공',
    },
  ] as { period: string; title: string; note?: string }[],
  awards: [] as { period: string; title: string; note?: string }[],
  certificates: [] as { period: string; title: string; note?: string }[],

  /** 아직 받지 못한 정보. 개발 서버에서만 보인다 */
  todo: [
    '사진',
    '수상·자격증',
    '지원 직무에 맞춘 슬로건 확정 (후보 3개는 뼈대 문서 참고)',
  ],
};

/** 홈 상단의 숫자 띠 */
export const heroStats: Metric[] = [
  {
    value: '3',
    label: '팀 프로젝트에서 AI 파트 담당',
    basis: '2026-07 ~ 2026-11',
  },
  {
    value: '약 490 run',
    label: '직접 학습한 모델',
    basis: 'On:마음 · 교차 검증 fold 제외',
  },
  {
    value: '933표',
    label: '블라인드 평가로 모델 선정',
    basis: '고르디 · 팀 평가자 7명, 16 Run',
  },
  {
    value: '16종',
    label: 'MCP 도구 설계·구현',
    basis: 'DevLink · Codex, Claude Code 연동',
  },
];

/** 일하는 방식 */
export const principles = [
  {
    title: '평가 먼저',
    body: '개선을 말하기 전에 재는 방법부터 만든다.',
    evidence:
      '고르디의 평가 도구는 모델 선정에서 끝나지 않고 카탈로그 부족과 불필요한 VLM 호출을 찾는 기준이 됐다.',
  },
  {
    title: '수치에는 분모',
    body: '모든 수치에 분모, 집단, 측정 조건을 함께 적는다.',
    evidence:
      'On:마음에서 "96%" 보고를 직접 71%로 정정한 뒤 만든 규칙이다.',
  },
  {
    title: '한계도 같은 무게로',
    body: '안 된 결과를 빼지 않고 같은 기준의 숫자로 남긴다.',
    evidence:
      '처음 보는 집 재현율 0.332, 같은 참조선에서 청소기 0/9를 그대로 보고했다.',
  },
  {
    title: 'AI 도구는 교차 검토',
    body: 'AI에게 구현을 맡기고, 다른 모델에게 독립 검증을 받는다.',
    evidence:
      'On:마음은 외부 LLM이 원자료로 다시 계산했고, DevLink는 커밋 전에 다른 모델로 검토했다.',
  },
];

/** About 화면의 기술 묶음. 무엇을 할 수 있는지를 프로젝트 근거로 적는다 */
export const skills = [
  {
    group: '모델 학습·평가',
    items: ['Python', 'PyTorch', 'NumPy'],
    can: 'TCN·GRU·LSTM·Transformer 시계열 분류 모델을 H200(BF16)에서 학습하고, 가구 단위 분할과 잠긴 test로 평가한다. 추론 경로를 GPU로 옮겨 4.11배 빠르게 만들었다.',
  },
  {
    group: 'LLM·멀티모달 응용',
    items: ['멀티모달 임베딩', 'VLM', 'OpenRouter', 'vLLM'],
    can: '임베딩 검색과 VLM 재정렬을 결합한 추천, 이미지 생성 프롬프트 설계, 모델 호출 경로 통일과 셀프 호스팅을 구현한다.',
  },
  {
    group: 'AI Agent 도구',
    items: ['MCP', 'TypeScript', 'zod'],
    can: 'MCP 서버 도구 16종을 설계·구현하고 Codex와 Claude Code에서 실제 왕복을 검증했다.',
  },
  {
    group: '서비스 연동',
    items: ['FastAPI', 'Spring Boot', 'Django REST', 'Kafka', 'MQTT', 'PostgreSQL', 'MySQL'],
    can: '추천·가상 피팅 API를 만들고, Kafka 기반 분석 서비스에 실제 모델 추론 경로를 붙였다. 외부 모델 장애에 대비한 대체 경로와 deadline을 둔다.',
  },
  {
    group: '품질·배포',
    items: ['Docker', 'GitHub Actions', 'Playwright', 'Rust'],
    can: 'Windows·macOS·Linux CI와 릴리스 패키징, 세 저장소를 함께 띄우는 E2E를 구축했다. Rust 로컬 브로커를 팀원과 함께 작성했다.',
  },
];
