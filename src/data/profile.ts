import type { Metric, SkillLevel } from './types';

/**
 * 프로필과 홈 화면 문안.
 * 빈 문자열이나 빈 배열로 둔 항목은 배포본에 나오지 않는다.
 */
export const profile = {
  name: '임효민',
  role: 'AI Engineer',
  updated: '2026.12',
  photo: '/images/profile.jpg',

  slogan: '모델을 바꾸기 전에 평가 기준부터 만드는 AI 엔지니어',
  /** slogan 안에서 강조할 구절 (그대로 포함되어 있어야 한다) */
  sloganHighlight: '평가 기준부터',
  intro:
    '데이터 구축과 모델 학습·평가부터 서비스 연동, AI Agent 도구(MCP)까지 세 번의 팀 프로젝트에서 AI 파트를 맡았습니다.',
  oneLineIntro:
    '모델을 바꾸기 전에 평가 기준부터 만들고, 숫자와 근거로 개선을 검증하는 AI 엔지니어 임효민입니다.',
  bio: [
    '데이터 구축과 모델 학습·평가부터 서비스 연동, AI Agent 도구(MCP) 개발까지 세 번의 팀 프로젝트에서 AI 파트를 맡아온 AI 엔지니어입니다.',
    '기능을 구현하는 데서 멈추지 않고 평가 도구를 먼저 설계해 데이터 품질과 모델 성능을 같은 기준으로 검증하며, 한계까지 투명하게 정리하는 방식을 지향합니다.',
    '앞으로도 모델의 출력을 안정적인 서비스 계약과 장애 대응 흐름까지 책임 있게 연결하는 엔지니어로 성장하고 싶습니다.',
  ],
  closing:
    '모델을 바꾸기 전에 평가 기준부터 만들고, 끝까지 검증하는 AI 엔지니어가 되겠습니다.',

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
    title: '측정 기준 우선',
    body: '개선 작업을 시작하기 전에 측정할 기준과 평가 도구를 먼저 만듭니다.',
    evidence:
      '고르디에서 만든 평가 도구는 모델 선정뿐 아니라 카탈로그 부족과 불필요한 VLM 호출을 찾아내는 기준이 되었습니다.',
  },
  {
    title: '수치와 조건을 함께 기록',
    body: '모든 성능 수치에 분모, 평가 집단, 측정 조건을 함께 남깁니다.',
    evidence:
      'On:마음에서 "96%"로 보고했던 결과를 71%로 정정한 이후 세운 원칙입니다.',
  },
  {
    title: '한계도 투명하게 공유',
    body: '잘 나오지 않은 결과도 숨기지 않고 같은 기준의 수치로 함께 기록합니다.',
    evidence:
      '처음 보는 집 재현율 0.332와 동일 기준선에서의 청소기 0/9 결과를 그대로 보고했습니다.',
  },
  {
    title: 'AI 도구 교차 검증',
    body: 'AI 코딩 도구로 구현 속도를 높이되, 다른 모델이나 독립 기준으로 결과를 다시 확인합니다.',
    evidence:
      'On:마음에서는 외부 모델이 원자료로 수치를 재계산했고, DevLink에서는 커밋 전에 다른 모델로 코드를 검토했습니다.',
  },
];

/** 기술 역량 (점 5개 척도) */
export const skillLevels: SkillLevel[] = [
  {
    name: 'Python',
    level: 4,
    note: 'PyTorch 시계열 모델 학습·GPU 추론 최적화, 대용량 데이터 파이프라인(521GB → 1Hz 캐시) 및 백엔드 API까지 주도적으로 구현합니다.',
  },
  {
    name: 'JS',
    level: 3,
    note: 'Vue 3(Pinia·Axios)로 실제 API 연동 화면을 구현하고, TypeScript 기반으로 MCP 서버 도구 16종을 설계·개발했습니다.',
  },
  {
    name: 'Django',
    level: 3,
    note: 'Django REST Framework로 게시글·댓글·좋아요 API 6종과 dj-rest-auth·SimpleJWT 기반 회원가입·권한 인증을 구현했습니다.',
  },
  {
    name: 'FastAPI',
    level: 3,
    note: '멀티모달 추천(/rank)과 비동기 가상 피팅(/try-on) API를 구축하고, 대체 경로(fallback)와 30초 timeout deadline을 적용했습니다.',
  },
  {
    name: 'MySQL',
    level: 3,
    note: '검수된 의류 상품 15,192건과 사이즈 데이터를 트랜잭션 단위로 시드하고 서비스 DB 스키마 계약에 맞춰 연동했습니다.',
  },
  {
    name: 'RAG',
    level: 3,
    note: '멀티모달 임베딩(768차원) 기반 벡터 검색(15k 상품, 25ms)과 VLM 재정렬 파이프라인을 설계하고 TPO 24개 쿼리로 적합률을 평가했습니다.',
  },
];

/** About 화면의 기술 묶음. 무엇을 할 수 있는지를 프로젝트 근거로 적는다 */
export const skills = [
  {
    group: '모델 학습·평가',
    items: ['Python', 'PyTorch', 'NumPy'],
    can: 'TCN·GRU·LSTM·Transformer 시계열 분류 모델을 H200(BF16)에서 학습하고, 가구 단위 분할과 잠긴 test 세트로 평가합니다. 추론 경로를 GPU로 옮겨 속도를 4.11배 개선했습니다.',
  },
  {
    group: 'LLM·멀티모달 응용',
    items: ['멀티모달 임베딩', 'VLM', 'OpenRouter', 'vLLM'],
    can: '임베딩 검색과 VLM 재정렬을 결합한 추천, 이미지 생성 프롬프트 설계, 모델 호출 경로 통일과 셀프 호스팅을 구현했습니다.',
  },
  {
    group: 'AI Agent 도구',
    items: ['MCP', 'TypeScript', 'zod'],
    can: 'MCP 서버 도구 16종을 설계·구현하고 Codex와 Claude Code에서 실제 왕복 동작을 검증했습니다.',
  },
  {
    group: '서비스 연동',
    items: ['FastAPI', 'Spring Boot', 'Django REST', 'Kafka', 'MQTT', 'PostgreSQL', 'MySQL'],
    can: '추천·가상 피팅 API를 구축하고 Kafka 기반 분석 서비스에 실제 모델 추론 경로를 연결했습니다. 외부 모델 장애에 대비한 대체 경로와 timeout deadline을 함께 구성합니다.',
  },
  {
    group: '품질·배포',
    items: ['Docker', 'GitHub Actions', 'Playwright', 'Rust'],
    can: 'Windows·macOS·Linux CI와 릴리스 패키징, 세 저장소를 함께 실행하는 E2E 테스트를 구축했습니다. Rust 로컬 브로커를 팀원과 함께 구현했습니다.',
  },
];
