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
    '전력 시계열 분류 모델링(PyTorch), 멀티모달 의상 추천·가상 피팅 API(FastAPI), 멀티 에이전트 협업 도구(MCP)까지 세 번의 팀 프로젝트에서 모두 AI 파트를 맡아 데이터 전처리부터 서빙과 도구 연동까지 직접 구현했습니다.',
  oneLineIntro:
    '결과가 기대만큼 나오지 않을 때 성급하게 모델부터 바꾸기보다 데이터와 채점 기준부터 다시 들여다보고, 외부 모델이 느려지거나 실패하더라도 서비스 전체가 멈추지 않게 뒷단까지 챙깁니다.',
  bio: [
    '오픈소스 MCP 협업 도구에서 팀장 겸 클라이언트 AI/MCP 파트를 맡아 서로 다른 코딩 도구(Codex, Claude Code) 간 작업 왕복과 자체 vLLM 서빙, Windows 세션·훅 지연 개선을 이끌었습니다 (DevLink).',
    '전력 파형으로 가전 사용 여부를 추정할 때 부진했던 평가 수치를 모델 변경 전에 원천 데이터부터 다시 살펴보아 가전별 정답 기준을 바로잡고, 중복 집계가 섞인 채점 오류도 1:1 매칭으로 고쳐 적었습니다 (On:마음).',
    '사람의 감각에 맞추어야 하는 패션 추천에서 성능이 아쉬웠던 이유가 순위 로직보다 옷 데이터 부족에 있다는 걸 상황별 평가로 찾아내 보강하고, 외부 모델 지연에도 멈추지 않도록 시간 제한과 규칙 기반 대체 점수를 두었습니다 (고르디).',
  ],
  closing:
    '데이터와 평가 기준이 맞는지부터 차분히 따져 보고, 예상치 못한 오류나 지연 앞에서도 서비스가 멈추지 않게 뒷단까지 챙기는 엔지니어로 일하고 싶습니다. 프로젝트나 상세 기록에 대해 궁금한 점이 있으시면 편하게 연락해 주세요.',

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
    'DevLink 수상 주체·상 이름 확정 후 수상 표기 복원 (profile.ts의 awards·heroStats, devlink.ts의 award)',
  ],
};

/** 홈 상단의 숫자 띠 */
export const heroStats: Metric[] = [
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
    note: 'FastAPI 비동기 추천·가상 피팅 API와 DRF 인증·게시판 백엔드를 만들고, 521GB 전력 원천 데이터 스트리밍 전처리 파이프라인과 NumPy 행렬 기반 벡터 검색(250ms → 25ms)을 구현했습니다.',
  },
  {
    category: 'AI / ML',
    name: 'PyTorch',
    level: 4,
    note: 'H200(BF16) 환경에서 TCN·GRU·LSTM·Transformer와 공개 모델 구조를 같은 조건으로 약 490회 학습해 비교했고, 입력 시계열 GPU 상주(4.11배)와 2-GPU 병렬화(추가 1.97배)로 추론 속도를 높이며 수치 일치까지 검증했습니다.',
  },
  {
    category: 'Agent / MCP',
    name: 'TypeScript',
    level: 3,
    note: 'Node.js 24와 공식 MCP SDK로 로컬 MCP 서버(도구 16종)를 설계·구현해 두 AI 코딩 도구 연동을 확인했고, zod 스키마로 입출력 검증과 타입을 일원화한 뒤 3개 저장소 통합 Playwright E2E를 구축했습니다.',
  },
  {
    category: 'AI System',
    name: 'LLM · 멀티모달',
    level: 3,
    note: 'OpenRouter와 자체 vLLM 서버를 연동해 멀티모달 임베딩 검색·VLM 재정렬·가상 피팅 API를 구현하면서, 외부 응답 지연에 대비한 30초 시간 제한과 규칙 기반 대체 점수, HTTP/1.1 고정 처리까지 함께 챙겼습니다.',
  },
  {
    category: 'Systems',
    name: 'Rust (공동 구현)',
    level: 3,
    note: '팀원과 로컬 브로커·CLI를 함께 구현하면서 권한 확인을 PowerShell 실행 대신 Win32 보안 API 호출로 바꿔 프롬프트 훅 지연을 줄였고(36~39ms), 프로세스 생존 확인으로 강제 종료된 세션을 바로 회수하도록(78~86초 → 3~5초) 고쳤습니다.',
  },
  {
    category: 'Database',
    name: 'MySQL · PostgreSQL',
    level: 3,
    note: 'SQLD 자격을 바탕으로 의류·사이즈 15,192건 트랜잭션 시더를 만들어 Spring 서비스 DB와 연동했고(MySQL), 가구 단위 동시 처리 잠금(advisory lock)과 이벤트 outbox, 마이그레이션을 관리했습니다(PostgreSQL).',
  },
  {
    category: 'Infra',
    name: 'Docker',
    level: 3,
    note: '모델 가중치를 내장한 추론 이미지와 MQTT(TLS)·Kafka·PostgreSQL 통합 검증 환경을 구성하고, AWS EC2 컨테이너 배포 연동과 S3 멱등 업로드, 자체 vLLM 서빙용 Compose 환경을 구축했습니다.',
  },
];
