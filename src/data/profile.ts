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
    '시계열 딥러닝 모델링(PyTorch), 멀티모달 추천·가상 피팅 API(FastAPI), 멀티 Agent 협업 도구(MCP)까지 3개 팀 프로젝트의 AI 파트를 전담했습니다.',
  oneLineIntro:
    '데이터·라벨·채점 기준을 먼저 바로잡고, 실측 수치와 장애 대응 계약으로 모델 출력을 서비스까지 연결합니다.',
  bio: [
    '중복 매칭 채점을 1:1 매칭으로 정정하고, 라벨 문턱을 낮춰 전자레인지 원천 일치도를 0.680 → 0.942로 높였습니다 (On:마음).',
    '블라인드 평가 도구와 24개 상황 쿼리 판정으로 카탈로그 부족과 VLM 지연을 진단해, 데이터 확장과 선택적 리랭크 생략 기준을 적용했습니다 (고르디).',
    '팀장·최종 발표자로 오픈소스 MCP 협업 도구를 이끌어 3개 OS CI·E2E와 셀프 호스팅 vLLM 경로, 두 AI Host 왕복 검증을 마쳤습니다 (DevLink).',
  ],
  closing:
    '재현 가능한 평가 기준과 안정적인 서비스 연동으로 팀에 기여하겠습니다. 프로젝트와 상세 기록에 대한 질문이나 협업 제안은 언제든 편하게 연락해 주세요.',

  links: {
    github: 'https://github.com/over-ture',
    opensource: 'https://github.com/DevLink-labs',
    email: 'gyals7056@gmail.com',
    resume: '',
  },

  education: [
    {
      period: '2026.01 ~ 2026.12',
      title: '삼성 청년 SW·AI 아카데미 (SSAFY) 15기',
      note: '멀티캠퍼스 · 1학기 웹 풀스택·SW 기초(Python, DRF, Vue 3) 및 2학기 실전 팀 프로젝트 3회 AI 파트 담당',
    },
    {
      period: '2023.01 ~ 2023.06',
      title: '디지털스마트부산 아카데미 (24주)',
      note: '대학·기업 협력형 · AI(머신러닝·딥러닝, 이미지·NLP) 및 웹 백엔드·SQL DB 기본기와 기업 실무 프로젝트 이수',
    },
    {
      period: '2016.03 ~ 2023.08',
      title: '동의대학교 졸업',
      note: '신소재공학부 금속소재공학 전공',
    },
  ] as { period: string; title: string; note?: string }[],
  awards: [
    {
      period: '2026.12.02',
      title: '삼성 청년 SW·AI 아카데미 자율프로젝트 우수상',
      note: '삼성전자 · 오픈소스 AI Agent 협업 도구 DevLink (팀장 · 최종 발표자)',
    },
  ] as { period: string; title: string; note?: string }[],
  certificates: [
    {
      period: '2023.10.06',
      title: 'SQL 개발자 (SQLD)',
      note: '한국데이터산업진흥원',
    },
  ] as { period: string; title: string; note?: string }[],

  /** 아직 받지 못한 정보. 개발 서버에서만 보인다 */
  todo: [
    '지원 직무에 맞춘 슬로건 확정 (후보 3개는 뼈대 문서 참고)',
  ],
};

/** 홈 상단의 숫자 띠 */
export const heroStats: Metric[] = [
  {
    value: '우수상',
    label: '삼성전자 자율프로젝트 수상',
    basis: 'DevLink · 팀장 · 2026.12',
  },
  {
    value: '약 490 run',
    label: '동일 기준 모델 학습·비교',
    basis: 'On:마음 · H200 BF16',
  },
  {
    value: '933표',
    label: '블라인드 모델 선정 평가',
    basis: '고르디 · 평가자 7명, 16 Run',
  },
  {
    value: '16종',
    label: '오픈소스 MCP 도구 구현',
    basis: 'DevLink · MIT 공개 저장소',
  },
];

/** 기술 역량 (점 5개 척도) */
export const skillLevels: SkillLevel[] = [
  {
    category: 'Language',
    name: 'Python',
    level: 4,
    note: 'FastAPI·DRF API, Kafka·MQTT 실시간 추론 서비스, AI Hub 521GB→1Hz 파이프라인, NumPy 15k 벡터 검색(250ms→25ms)을 구현했습니다.',
  },
  {
    category: 'AI / ML',
    name: 'PyTorch',
    level: 4,
    note: 'H200(BF16) 환경에서 1D TCN·GRU·LSTM·Transformer 및 공개 모델 약 490 run을 비교하고, GPU 추론 4.11배 가속과 선택 6장면 30/30 재현을 검증했습니다.',
  },
  {
    category: 'Agent / MCP',
    name: 'TypeScript',
    level: 3,
    note: 'Node.js 24·공식 MCP SDK로 DevLink 로컬 MCP 서버, zod 단일 스키마 계약, Playwright E2E를 구현했습니다.',
  },
  {
    category: 'AI System',
    name: 'LLM · 멀티모달',
    level: 3,
    note: 'OpenRouter·vLLM(셀프 호스팅)·멀티모달 임베딩(768차원)·VLM 재정렬 및 가상 피팅 API를 연동하고 fallback·30초 deadline·HTTP/1.1 고정 등 장애 대응을 구현했습니다.',
  },
  {
    category: 'Systems',
    name: 'Rust (공동 구현)',
    level: 3,
    note: 'DevLink 로컬 브로커·CLI를 팀원과 공동 구현했으며, Win32 보안 API 전환(3,680개 조합 검증·훅 36~39ms)과 PID 기반 좀비 세션 회수(83초→3~5초)를 맡았습니다.',
  },
  {
    category: 'Database',
    name: 'MySQL · PostgreSQL',
    level: 3,
    note: 'SQLD 자격을 보유하며 15,192건 트랜잭션 시딩(MySQL)과 가구 단위 advisory lock·outbox·마이그레이션 관리(PostgreSQL)를 수행했습니다.',
  },
  {
    category: 'Infra',
    name: 'Docker',
    level: 3,
    note: '실제 모델 체크포인트 내장 추론 이미지, MQTT(TLS)·Kafka·PostgreSQL Compose 검증 환경 및 EC2·S3 멱등 업로드 연동을 구성했습니다.',
  },
];
