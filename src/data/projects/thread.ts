import type { Project } from '../types';

export const thread: Project = {
  slug: 'thread',
  order: 4,
  featured: true,
  title: 'ThRead',
  tagline: '책으로 이어지는 독서 기록 커뮤니티',
  summary:
    '도서 정보를 보고 독서 기록(Thread)을 남기며 댓글과 좋아요로 소통하는 웹 서비스입니다. 2인 하루 과제에서 게시글·댓글·좋아요·회원 인증 API와 Vue 화면의 실제 API 연동을 맡았습니다.',
  period: '2026-06-12 (1일)',
  course: 'SSAFY 15기 웹 백엔드·프론트엔드 단기 페어 과제',
  team: '2인 페어',
  role: '게시글·인증 API, Vue 실연동',
  scope: [
    '게시글·댓글·좋아요 REST API 6종',
    '도서·카테고리 API DB 조회 전환',
    '회원가입 확장과 JWT 로그인',
    'Vue 화면의 Mock → 실제 API 연동',
  ],
  boundary: '기본 코드(모델·fixture·Vue 골격)와 홈·도서 목록·도서 상세 화면은 팀원이 구현했습니다.',
  stack: ['Django 5.2', 'Django REST Framework', 'dj-rest-auth', 'SimpleJWT', 'Vue 3', 'Pinia', 'Axios', 'SQLite'],
  headline: [
    {
      value: '6종',
      label: '게시글·댓글·좋아요 REST API',
      basis: '목록·작성·상세·수정·삭제·좋아요, 작성자 권한 검사 포함',
    },
    {
      value: '201 · 401/403',
      label: '회원가입·JWT 및 권한 검증',
      basis: '2026-12 재실행, 비로그인 401 · 타인 삭제 403 확인',
    },
    {
      value: '16개 파일',
      label: 'API·인증·Vue 실연동 구현',
      basis: '커밋 e684674 (+1,087 / −101) · 56fe185',
    },
  ],
  problem: [
    'AI 작업은 포함되지 않은 프로젝트입니다. 모델을 서비스에 붙이기 전에 필요한 웹 기본기(REST API, JWT 인증, 프론트 연동)를 하루 만에 완성하는 페어 과제였습니다.',
  ],
  architecture: {
    diagram: [
      'Vue 3 (Vite, :5173)',
      '  ├─ Pinia auth 스토어 (JWT · 사용자 상태)',
      '  ├─ Axios 인터셉터 (Bearer 토큰 자동 주입)',
      '  └─ Router 가드 (비로그인 글쓰기 차단)',
      '        │ REST (CORS: localhost:5173)',
      'Django 5.2 + DRF (:8000)',
      '  ├─ dj-rest-auth + allauth (SimpleJWT)',
      '  ├─ books 앱 (Book·Category·Thread·Comment)',
      '  └─ accounts 앱 (AbstractUser 확장)',
      'SQLite · media/ (게시글 커버 이미지)',
    ].join('\n'),
    note: 'Vue 3 프론트엔드와 Django REST Framework 백엔드를 JWT 기반으로 연동하고, CORS를 허용해 로컬 개발 환경에서 분리 실행했습니다.',
  },
  builds: [
    {
      title: '게시글·댓글·좋아요 API',
      what: '게시글 작성·조회·수정·삭제, 좋아요 토글, 댓글 작성·삭제 API 6종을 구현하고 도서 28권·카테고리 8개 API를 fixture 직접 읽기에서 DB 조회 + Serializer 방식으로 전환했습니다. 업로드 파일이 없으면 data/images의 PNG 12장 중 하나를 커버로 무작위 지정하며, 직렬화에 book_title·likes_count·is_liked·댓글 목록을 포함해 요청 한 번으로 상세를 그리도록 구성했습니다.',
      why: '수정·삭제는 작성자만 수행할 수 있어야 하므로 비로그인 작성에는 401, 다른 사용자의 글 삭제에는 403을 반환하도록 권한을 분리했습니다.',
      tech: ['Django REST Framework', 'SQLite'],
    },
    {
      title: '회원가입 확장',
      what: 'CustomRegisterSerializer로 기본 계정 정보에 더해 나이, 성별, 주간 평균 독서 시간, 연간 독서량, 프로필 사진, 관심 장르(M:N)를 가입 시 함께 입력받도록 확장했습니다. /dj-rest-auth/registration/과 /dj-rest-auth/login/에서 JWT를 발급하도록 설정했습니다.',
      why: '계정과 추가 프로필이 한 번에 저장되도록 저장 로직을 transaction.atomic으로 묶었습니다.',
      tech: ['dj-rest-auth', 'django-allauth', 'SimpleJWT'],
    },
    {
      title: 'Vue 화면의 실제 API 연동',
      what: 'LoginView·SignupView(관심 장르 다중 선택 포함)를 새로 구현하고, 게시글 목록·상세·작성 화면이 localStorage 가짜 데이터 대신 실제 API를 사용하도록 변경했습니다. 내비게이션 바에 로그인 상태를 표시하고 상세 화면의 댓글 작성·삭제와 좋아요 토글을 서버 응답으로 갱신하도록 연결했습니다.',
      why: '라우터 가드(beforeEach)를 적용해 비로그인 사용자의 글쓰기 진입을 차단했습니다.',
      tech: ['Vue 3', 'Pinia', 'Vue Router', 'Axios'],
    },
  ],
  cases: [
    {
      title: 'Axios 인스턴스 인증 헤더 미반영 해결',
      symptom:
        '로그인 후 전역 axios 기본 헤더에 토큰을 넣어도 API 인스턴스 요청에 반영되지 않았습니다.',
      cause: 'axios.create() 인스턴스는 생성 시점 기본값만 유지해 이후 전역 변경을 따르지 않습니다.',
      action: '요청 인터셉터에서 매 요청마다 localStorage 토큰을 읽어 Authorization 헤더를 주입했습니다.',
      result: '모든 API 요청에 JWT 인증 헤더가 자동 반영되도록 해결했습니다.',
    },
    {
      title: 'dj-rest-auth 회원가입 allauth 연동 설정',
      symptom:
        'dj-rest-auth registration 엔드포인트 구성 시 회원가입과 JWT 발급이 동작하지 않았습니다.',
      cause: 'registration 기능이 django-allauth·sites 앱과 이메일 인증 설정에 의존하기 때문입니다.',
      action: 'sites·allauth 앱 3개·AccountMiddleware·SITE_ID를 추가하고 이메일 인증을 비활성화했습니다.',
      result: '회원가입(201)·로그인 모두 JWT 발급과 확장 프로필 저장이 정상 동작했습니다.',
    },
  ],
  results: [
    { value: '36개 객체', label: 'migrate + fixture 적재', basis: '도서 28권 · 카테고리 8개' },
    { value: '201', label: '회원가입 → JWT → 추가 프로필 저장', basis: '나이·성별·독서량·관심 장르 저장 확인' },
    { value: '201 / 204', label: '게시글 작성 · 작성자 삭제', basis: '커버 이미지 자동 지정, 댓글·게시글 삭제 204' },
    { value: '401 / 403', label: '비로그인 작성 / 타인 게시글 삭제', basis: '작성자 권한 검사 확인' },
    { value: '통과', label: '프론트 npm ci + vite build', basis: '2026-12 저장소 재실행 검증' },
  ],
  limits: [
    'requirements.txt에 django-allauth가 빠져 있어 새 환경에서 바로 실행되지 않으며, 65.23.0 수동 설치 후 정상 동작합니다.',
    'allauth 65에서 deprecated된 ACCOUNT_EMAIL_REQUIRED 설정을 ACCOUNT_SIGNUP_FIELDS로 교체해야 합니다.',
    'SECRET_KEY가 settings에 하드코딩되어 있어 환경 변수로 분리해야 합니다.',
    '기본 코드의 OpenAI 기반 커버 이미지 생성(books/utils.py)은 사용하지 않았고, 명세대로 제공 이미지 무작위 지정만 연결했습니다.',
  ],
  retro: [
    '하루짜리 페어 과제였지만 REST API 설계, 작성자 권한 분리(401/403), JWT 인증과 Vue SPA 인터셉터 연동을 처음부터 끝까지 연결해 보며 이후 AI 서비스 API를 구축할 때 필요한 웹 기본기를 다졌습니다.',
    '2026-12 재실행 검증 과정에서 requirements.txt의 django-allauth 누락과 SECRET_KEY 하드코딩을 발견했고, 이후 팀 프로젝트에서는 의존성 고정·환경 변수 분리·Docker 실행 검증을 기본 원칙으로 삼았습니다.',
  ],
  links: [
    { label: '팀 GitLab 저장소 (ThRead)', href: 'https://lab.ssafy.com/dlwjdgns0709/12-pjt', access: 'ssafy' },
    { label: '개인 Fork 저장소 (ThRead)', href: 'https://lab.ssafy.com/gyals7056/12-pjt', access: 'ssafy' },
  ],
  todo: ['화면 캡처 2~3장 (로컬 실행 후, 선택)'],
  slideSummary: {
    features: [
      { lead: 'REST API 6종 구현', text: '게시글·댓글·좋아요 CRUD 및 도서·카테고리 DB 조회 전환' },
      { lead: '회원가입 확장 · JWT 인증', text: 'dj-rest-auth 기반 확장 프로필 저장 및 SimpleJWT 로그인' },
      { lead: 'Vue 3 실제 API 연동', text: '로그인·회원가입 화면 신설 및 Mock 데이터를 서버 연동으로 전환' },
    ],
    troubleshooting: [
      { lead: 'Axios 인증 헤더 미반영 해결', text: '요청 인터셉터에서 localStorage JWT 토큰 자동 주입' },
      { lead: 'allauth 연동 설정 정상화', text: 'sites·allauth 앱·미들웨어 의존 설정으로 회원가입 JWT 발급 복구' },
    ],
    outcome: [
      { lead: '재실행 검증 통과', text: '2026-12 기준 회원가입 201 · 비로그인 401 · 타인 삭제 403 확인' },
      { lead: '프론트 빌드 확인', text: 'npm ci + vite build 정상 통과 및 웹 API 인증 기본기 정리' },
    ],
  },
  techReasons: [
    {
      name: 'Django 5.2 · DRF',
      reason: '하루 과제 일정 안에서 도서·게시글·댓글·좋아요 모델과 직렬화, 작성자 권한 검사(401/403)를 빠르게 구현하기 위해 선택했습니다.',
    },
    {
      name: 'dj-rest-auth · SimpleJWT',
      reason: 'CustomRegisterSerializer로 독서 성향 필드를 확장하고 transaction.atomic으로 묶어, 분리된 Vue SPA와 stateless JWT 인증을 연결하기 위해 사용했습니다.',
    },
    {
      name: 'Vue 3 · Pinia · Vue Router',
      reason: '팀원이 잡은 SPA 골격 위에서 auth 스토어로 JWT 상태를 관리하고, beforeEach 라우터 가드로 비로그인 글쓰기 진입을 제어하기 위해 적용했습니다.',
    },
    {
      name: 'Axios 요청 인터셉터',
      reason: '전역 기본값 변경을 따르지 않는 axios.create() 인스턴스에서도 매 요청 시 localStorage의 최신 토큰을 Authorization 헤더에 자동 주입하기 위해 구성했습니다.',
    },
  ],
};
