import type { Project } from '../types';

export const thread: Project = {
  slug: 'thread',
  order: 4,
  featured: true,
  title: 'ThRead',
  tagline: '책으로 이어지는 독서 기록 커뮤니티',
  summary:
    '도서 정보를 둘러보고 독서 기록(Thread)을 남기며 댓글과 좋아요로 소통하는 커뮤니티 웹 서비스입니다. 하루 동안 진행한 2인 페어 과제에서 주어진 기본 골격 위에 게시글·댓글·좋아요 REST API 6종과 확장 회원가입·JWT 로그인, Vue 화면의 실제 API 연동을 맡았습니다.',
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
  boundary: '기본 골격(모델·fixture·Vue 초기 구조)과 홈·도서 목록·도서 상세 화면은 페어 팀원이 구현했습니다.',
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
    'AI 모델은 들어가지 않은 웹 기본기 과제입니다. 하루 동안 주어진 기본 골격 위에서 가짜 데이터(localStorage)로만 돌던 화면에 작성자 권한 검사와 JWT 회원 인증을 붙여 실제 프론트·백엔드 서비스 흐름으로 완성해야 했습니다.',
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
    note: 'Vue 3 프론트엔드와 Django REST Framework 백엔드를 JWT 기반으로 연결하고, 로컬 개발 환경에서 포트를 분리해 실행했습니다.',
  },
  builds: [
    {
      title: '게시글·댓글·좋아요 API',
      what: '게시글 작성·조회·수정·삭제와 좋아요 토글, 댓글 작성·삭제 API 6종을 구현하고 도서 28권·카테고리 8개 조회도 fixture 파일 직접 읽기에서 DB 조회 방식으로 바꿨습니다. 업로드 이미지가 없을 때는 기본 제공 PNG 12장 중 하나를 커버로 지정하고, 응답 하나에 도서 제목·좋아요 수·내 좋아요 여부·댓글 목록을 함께 담아 상세 화면이 요청 한 번으로 그려지도록 구성했습니다.',
      why: '글과 댓글의 수정·삭제는 작성자 본인만 할 수 있어야 하므로 비로그인 요청에는 401, 다른 사용자의 삭제 시도에는 403이 내려가도록 권한을 나눴습니다.',
      tech: ['Django REST Framework', 'SQLite'],
    },
    {
      title: '회원가입 확장과 JWT 로그인',
      what: 'CustomRegisterSerializer를 작성해 기본 계정 정보 외에 나이, 성별, 주간 독서 시간, 연간 독서량, 프로필 사진, 관심 장르(M:N)까지 가입할 때 함께 받도록 넓히고, 가입과 로그인 엔드포인트에서 바로 JWT를 발급하도록 연결했습니다.',
      why: '기본 계정 생성과 추가 독서 프로필 저장 중 한쪽만 반영되는 일이 없도록 저장 로직을 transaction.atomic으로 묶었습니다.',
      tech: ['dj-rest-auth', 'django-allauth', 'SimpleJWT'],
    },
    {
      title: 'Vue 화면의 실제 API 연동',
      what: '로그인·회원가입 화면(관심 장르 다중 선택 포함)을 새로 만들고, localStorage 가짜 데이터를 읽던 게시글 목록·상세·작성 화면을 모두 실제 백엔드 API 호출로 바꿨습니다. 상단 내비게이션 바에 로그인 상태를 반영하고 댓글 작성·삭제와 좋아요 토글도 서버 응답 기준으로 즉시 갱신되도록 이어 붙였습니다.',
      why: '비로그인 상태에서 글쓰기 주소로 바로 접근하는 경우를 막기 위해 Vue Router 가드(beforeEach)에서 먼저 로그인 여부를 확인하도록 처리했습니다.',
      tech: ['Vue 3', 'Pinia', 'Vue Router', 'Axios'],
    },
  ],
  cases: [
    {
      title: '로그인 후에도 API 요청에 인증 정보가 빠지던 문제',
      symptom:
        '로그인 직후 전역 axios 기본 헤더에 토큰을 넣어 두었는데도 실제 API 요청에는 인증 헤더가 실리지 않았습니다.',
      cause: 'axios.create()로 따로 만들어 둔 인스턴스는 생성 시점의 기본값만 들고 있어 이후에 바뀐 전역 설정을 따라가지 않고 있었습니다.',
      action: '해당 API 인스턴스의 요청 인터셉터에서 매 요청마다 localStorage의 토큰을 읽어 Authorization 헤더를 직접 넣어 주도록 고쳤습니다.',
      result: '로그인 직후 나가는 모든 게시글·댓글·좋아요 요청에 JWT 인증 정보가 빠짐없이 실리는 것을 확인했습니다.',
    },
    {
      title: 'dj-rest-auth 회원가입 API 미동작 해결',
      symptom:
        'dj-rest-auth의 registration 경로를 붙였을 때 회원가입과 JWT 발급이 바로 동작하지 않았습니다.',
      cause: 'dj-rest-auth 회원가입 기능이 django-allauth와 sites 프레임워크, 이메일 인증 기본 설정에 맞물려 돌아가기 때문이었습니다.',
      action: 'sites와 allauth 관련 앱·AccountMiddleware·SITE_ID 설정을 추가하고 별도 메일 서버 없이 가입되도록 이메일 인증 옵션을 껐습니다.',
      result: '확장 프로필 저장과 회원가입(201), 로그인 시 JWT 발급까지 한 흐름으로 정상 동작하는 것을 확인했습니다.',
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
    '당시 제출본 requirements.txt에 django-allauth가 빠져 있어 새 환경에서는 65.23.0 버전을 수동 설치해야 실행됩니다.',
    'allauth 65 버전에서 예고된 deprecated 설정(ACCOUNT_EMAIL_REQUIRED)이 남아 있어 ACCOUNT_SIGNUP_FIELDS로 교체가 필요합니다.',
    '학습용 과제 설정 그대로 SECRET_KEY가 코드에 남아 있어 운영 환경이라면 환경 변수로 분리해야 합니다.',
    '기본 제공 코드에 있던 OpenAI 커버 생성 함수(books/utils.py)는 쓰지 않고 과제 명세대로 기본 이미지 무작위 지정만 연결했습니다.',
  ],
  retro: [
    '하루짜리 짧은 페어 과제였지만 REST API 6종과 작성자 권한 분리(401·403), JWT 로그인부터 Vue 요청 인터셉터까지 앞뒤 인증 흐름을 처음부터 끝까지 이어 보면서 이후 프로젝트에서 AI 서빙 API를 백엔드에 붙일 때 필요한 웹 기본기를 익혔습니다.',
    '포트폴리오를 정리하며 저장소를 새로 내려받아 다시 돌려 보는 과정에서 requirements.txt의 패키지 누락과 시크릿 키 하드코딩을 직접 확인했고, 그 뒤로 진행한 팀 프로젝트에서는 의존성 고정과 환경 변수 분리, 컨테이너 실행 검증을 기본으로 챙기게 됐습니다.',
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
