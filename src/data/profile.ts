import type { SkillLevel } from './types';

/**
 * 프로필과 홈 화면 문안.
 * 빈 문자열이나 빈 배열로 둔 항목은 배포본에 나오지 않는다.
 *
 * 홈에는 가치관·계획·강점·역량만 적는다. "한 일"과 수치는 프로젝트 상세에만 둔다.
 */
export const profile = {
  name: '임효민',
  role: 'AI Engineer',
  updated: '2026.12',
  photo: '/images/profile.jpg',

  slogan: '모델을 바꾸기 전에 평가 기준부터 만드는 AI 엔지니어',
  /** slogan 안에서 강조할 구절 (그대로 포함되어 있어야 한다) */
  sloganHighlight: '평가 기준부터',
  /** 슬로건 아래 자기소개 한 줄 */
  intro: '데이터 전처리부터 모델 평가·서빙·도구 연동까지, AI 파트를 처음부터 끝까지 맡아 온 엔지니어',

  /** AI 개발자로서의 가치관 */
  values:
    'AI 서비스의 가치는 모델 호출 자체가 아니라 평가 기준, 데이터 정합성, 지연·장애 방어, 시스템 간 계약에서 결정된다.',
  /** 단기 · 중기 · 장기 계획 */
  plan: [
    {
      term: '단기',
      text: '서비스의 데이터 흐름·입출력 계약·평가 지표 파악, 재현 가능한 검증 환경과 안정적인 추론·대체 경로 구축',
    },
    {
      term: '중기',
      text: 'LLM·멀티모달 파이프라인의 품질·지연·비용을 정량 측정해 불필요한 모델 호출 축소',
    },
    {
      term: '장기',
      text: '연구와 프로덕션 사이를 잇는, 근거와 수치로 신뢰받는 AI 시스템 설계',
    },
  ] as { term: string; text: string }[],
  /** 그래서 지금 키우고 있는 강점. 프로젝트 이름과 수치는 적지 않는다 */
  strengths: [
    {
      title: '평가 기준 설계',
      text: '모델을 바꾸기 전에 정답 기준과 채점 방식부터 검증',
    },
    {
      title: '데이터·경계 검증',
      text: '데이터 분할과 입출력 계약을 원자료 기준으로 끝까지 대조',
    },
    {
      title: '지연·장애 방어',
      text: '외부 모델이 느리거나 실패해도 서비스가 멈추지 않는 대체 경로 설계',
    },
  ] as { title: string; text: string }[],

  closing: '프로젝트나 상세 기록에 대해 궁금한 점은 편하게 연락 주세요.',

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
      note: '멀티캠퍼스 · 1학기 Python·알고리즘·DRF·Vue 3 기반 웹 풀스택 및 SW 기초 과정을 수료하고, 2학기 실전 팀 프로젝트 3회에서 AI 파트 전담',
    },
    {
      period: '2023.01 ~ 2023.06',
      title: '디지털스마트부산 아카데미 (24주)',
      note: '부경대학교(대학·기업 협력형) · Python과 머신러닝·딥러닝 기초, 이미지·자연어 처리, Python·Java 웹 백엔드와 SQL DB를 학습하고 연계 팀 프로젝트 수행',
    },
    {
      period: '2016.03 ~ 2023.08',
      title: '동의대학교 졸업',
      note: '신소재공학부 금속소재공학 전공',
    },
  ] as { period: string; title: string; note?: string }[],
  /** DevLink 수상은 확정됐지만 수상 주체·상 이름 발표 전이라 비워 둔다. 확정되면 다시 적는다 */
  awards: [] as { period: string; title: string; note?: string }[],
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
    'DevLink 수상 주체·상 이름 확정 후 수상 표기 복원 (profile.ts의 awards, devlink.ts의 award)',
  ],
};

/**
 * 기술 역량 (점 5개 척도).
 * points에는 경험이 아니라 "지금 할 수 있는 일"을 적는다. 프로젝트 이름과 수치는 넣지 않는다.
 */
export const skillLevels: SkillLevel[] = [
  {
    category: 'Language',
    name: 'Python',
    level: 4,
    points: [
      '비동기 API 서버(FastAPI)와 수백 GB 규모 원천 데이터의 스트리밍 전처리 파이프라인 설계·구현 가능',
      '반복 연산을 NumPy 행렬 연산으로 바꿔 병목을 줄이는 최적화 가능',
    ],
  },
  {
    category: 'AI / ML',
    name: 'PyTorch',
    level: 4,
    points: [
      '시계열 분류 모델(TCN·GRU·LSTM·Transformer)을 같은 조건으로 학습·비교하는 실험 설계 가능',
      '혼합 정밀도(BF16)·멀티 GPU 환경에서 추론 병목을 찾아 개선하고 결과 일치까지 검증 가능',
    ],
  },
  {
    category: 'Agent / MCP',
    name: 'TypeScript',
    level: 3,
    points: [
      '공식 MCP SDK로 AI 코딩 도구가 호출하는 MCP 서버와 도구 설계·구현 가능',
      'zod 스키마 하나로 입출력 검증·타입·공개 규격을 묶고 Playwright로 E2E 검증 가능',
    ],
  },
  {
    category: 'AI System',
    name: 'LLM · 멀티모달',
    level: 3,
    points: [
      '외부 LLM API(OpenRouter)와 자체 서빙(vLLM)을 같은 코드로 바꿔 붙이는 호출 경로 구현 가능',
      '임베딩 검색과 VLM 재정렬을 잇는 추천 파이프라인 구현, 지연·실패에 대비한 시간 제한과 규칙 기반 대체 경로 설계 가능',
    ],
  },
  {
    category: 'Systems',
    name: 'Rust',
    level: 3,
    points: [
      '기존 Rust 코드베이스(tokio 기반 상주 프로세스)에 OS API를 직접 호출하는 기능을 혼자 추가·수정 가능',
      '지연과 세션 문제를 측정해 원인을 찾고 수정 가능 (새 프로젝트의 구조 설계는 공동 작업 경험까지)',
    ],
  },
  {
    category: 'Database',
    name: 'MySQL · PostgreSQL',
    level: 3,
    points: [
      '서비스 DB 스키마에 맞춘 대량 시드를 트랜잭션으로 적재하고 마이그레이션 관리 가능',
      'advisory lock과 outbox 패턴으로 동시 처리와 이벤트 발행의 일관성 확보 가능',
    ],
  },
  {
    category: 'Infra',
    name: 'Docker',
    level: 3,
    points: [
      '모델 가중치를 포함한 추론 이미지와 메시지 브로커·DB를 묶은 Compose 통합 검증 환경 구성 가능',
      'AWS EC2 배포와 S3 연동, 자체 LLM 서빙(vLLM) 환경 구성 가능',
    ],
  },
];

/** 수준 기준 (점 개수별 정의). 자율성 기준으로 적는다 */
export const skillLegend: { level: number; name: string; text: string }[] = [
  { level: 4, name: '능숙', text: '설계를 스스로 선택하고, 성능·오류 문제를 직접 진단해 개선 가능' },
  { level: 3, name: '활용', text: '공식 문서를 참고해 필요한 기능을 혼자 구현하고 검증 가능' },
];

/** 그 밖에 프로젝트에서 사용한 기술. 문서를 보며 기존 코드를 수정할 수 있는 수준 */
export const skillEtc: { group: string; items: string[] }[] = [
  { group: 'AI · 데이터', items: ['NumPy', 'pandas', 'PyArrow', '멀티모달 임베딩', 'VLM'] },
  { group: 'Backend · API', items: ['FastAPI', 'Pydantic', 'Django REST Framework', 'Spring Boot'] },
  { group: 'Agent · 도구', items: ['MCP SDK', 'zod', 'Node.js'] },
  { group: '메시징 · DB', items: ['Kafka', 'MQTT(TLS)', 'SQLAlchemy', 'Alembic'] },
  { group: '인프라 · 검증', items: ['Docker Compose', 'AWS EC2·S3', 'GitHub Actions', 'pytest', 'Playwright', 'Prometheus'] },
  { group: 'Frontend', items: ['Vue 3', 'React'] },
];
