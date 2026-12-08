import type { Project } from '../types';

export const thread: Project = {
  slug: 'thread',
  order: 4,
  featured: true,
  title: 'ThRead',
  tagline: '책으로 이어지는 독서 기록 커뮤니티',
  // 검색·공유용 설명 (화면에는 나오지 않는다)
  summary:
    '도서 정보를 둘러보고 독서 기록(Thread)을 남기며 댓글과 좋아요로 소통하는 커뮤니티 웹 서비스. 하루 동안 진행한 2인 페어 과제에서 게시글·댓글·좋아요 REST API 6종, 확장 회원가입·JWT 로그인, Vue 화면의 실제 API 연동 담당.',
  period: '2026-06-12 (1일)',
  course: 'SSAFY 15기 웹 백엔드·프론트엔드 단기 페어 과제',
  team: '2인 페어',
  role: '게시글·인증 API, Vue 실연동',
  stack: ['Django 5.2', 'Django REST Framework', 'dj-rest-auth', 'SimpleJWT', 'Vue 3', 'Pinia', 'Axios', 'SQLite'],
  // 홈 카드에는 앞의 2개만 나온다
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

  // 01 개요
  overview: {
    background:
      'AI 모델이 들어가지 않은 웹 기본기 과제. 가짜 데이터(localStorage)로만 돌던 화면을 하루 안에 실제 프론트·백엔드 서비스 흐름으로 완성해야 함',
    goal: '작성자 권한 검사와 JWT 인증을 붙여 게시글·댓글·좋아요가 실제 API로 동작하게 연결',
    features: [
      '도서 28권 · 카테고리 8개 둘러보기',
      '독서 기록(Thread) 작성 · 수정 · 삭제',
      '댓글 · 좋아요로 소통',
      '독서 성향을 함께 받는 회원가입 · 로그인',
    ],
  },

  // 02 내가 한 일
  scopeMap: [
    { name: '기본 골격 · 도서 화면', detail: '모델 · fixture · 홈 · 도서 목록/상세', owner: 'team' },
    { name: '게시글 · 댓글 · 좋아요 API', detail: 'Django REST Framework 6종', owner: 'mine' },
    { name: '회원가입 · JWT 로그인', detail: 'dj-rest-auth · SimpleJWT', owner: 'mine' },
    { name: 'Vue 실제 API 연동', detail: 'Pinia · Axios · Router 가드', owner: 'mine' },
  ],
  builds: [
    {
      title: '게시글·댓글·좋아요 API',
      what: '게시글 작성·조회·수정·삭제, 좋아요 토글, 댓글 작성·삭제 API 6종 구현',
      why: '수정·삭제는 작성자 본인만 가능해야 함 → 비로그인 요청 401, 다른 사용자의 삭제 시도 403으로 권한 분리',
      how: [
        '응답 하나에 도서 제목 · 좋아요 수 · 내 좋아요 여부 · 댓글 목록 포함 → 상세 화면을 요청 1번으로 표시',
        '도서 28권 · 카테고리 8개 조회를 fixture 직접 읽기에서 DB 조회로 전환',
      ],
      outputs: [{ label: '커밋 e684674 (+1,087 / −101, 16파일)' }],
      groups: [
        { label: '게시글', items: ['목록', '작성', '상세 · 수정 · 삭제'] },
        { label: '좋아요', items: ['토글 + 현재 개수'] },
        { label: '댓글', items: ['작성', '삭제'] },
      ],
    },
    {
      title: '회원가입 확장과 JWT 로그인',
      what: '가입할 때 독서 성향 6항목까지 받고, 가입·로그인 직후 JWT 발급',
      why: '계정 생성과 독서 프로필 저장 중 한쪽만 반영되면 안 됨 → 저장을 transaction.atomic으로 묶음',
      how: [
        'CustomRegisterSerializer로 가입 필드 확장 (관심 장르는 M:N)',
        '메일 서버 없이 가입되도록 allauth 이메일 인증 비활성화',
      ],
      outputs: [{ label: '/dj-rest-auth/registration/ · /login/' }],
      groups: [
        { label: '가입 입력', badge: '6항목', items: ['나이 · 성별', '주간 독서 시간 · 연간 독서량', '프로필 사진 · 관심 장르'] },
        { label: '발급', badge: 'JWT', items: ['가입 · 로그인 직후'] },
      ],
    },
    {
      title: 'Vue 화면의 실제 API 연동',
      what: '로그인·회원가입 화면을 새로 만들고, 가짜 데이터를 읽던 게시글 화면 3종을 실제 API 호출로 전환',
      why: '비로그인 상태로 글쓰기 주소에 바로 들어오는 경우 차단 필요 → Router 가드(beforeEach)에서 로그인 여부 먼저 확인',
      how: [
        'Pinia auth 스토어로 JWT · 사용자 상태 관리',
        '댓글 · 좋아요 결과를 서버 응답 기준으로 즉시 갱신',
      ],
      outputs: [{ label: 'LoginView · SignupView' }, { label: '커밋 56fe185' }],
      groups: [
        { label: '새 화면', items: ['로그인', '회원가입'] },
        { label: 'Mock → API 전환', items: ['목록', '상세', '작성'] },
        { label: '접근 제어', badge: '가드', items: ['비로그인 글쓰기 차단'] },
      ],
    },
  ],

  // 03 트러블슈팅
  cases: [
    {
      title: '로그인 후에도 API 요청에 인증 헤더가 빠지던 문제',
      symptom: '로그인 직후 전역 axios 기본 헤더에 토큰을 넣었는데도 실제 API 요청에는 인증 헤더가 실리지 않음',
      cause: 'axios.create()로 만든 인스턴스는 생성 시점의 기본값만 보유 → 이후에 바뀐 전역 설정을 따라가지 않음',
      action: '해당 인스턴스의 요청 인터셉터에서 매 요청마다 localStorage의 토큰을 읽어 Authorization 헤더 주입',
      result: '게시글 · 댓글 · 좋아요 요청 전부에 JWT 헤더 포함. 2026-12 재검증은 백엔드 API 호출과 프론트 빌드까지이며 화면 클릭 흐름은 다시 돌리지 않음',
      compare: {
        label: '로그인 후 API 요청',
        before: '헤더 없음',
        after: 'Bearer 토큰',
        beforeLabel: '전역 기본값 설정',
        afterLabel: '요청 인터셉터',
      },
    },
  ],

  // 04 성과
  results: [
    {
      value: '6종',
      label: '게시글 · 댓글 · 좋아요 REST API',
      how: '하루 일정 → Django REST Framework로 모델 · 직렬화 · 권한 검사를 한 흐름으로 구현',
      basis: '커밋 e684674 (+1,087 / −101, 16파일) · 56fe185',
    },
    {
      value: '401 / 403',
      label: '비로그인 작성 / 타인 게시글 삭제 차단',
      how: '수정 · 삭제에서 작성자 본인 여부 검사 → 2026-12에 저장소를 새로 받아 다시 실행해 확인',
      basis: '회원가입 · 게시글 작성 201, 작성자 삭제 204도 함께 확인',
    },
  ],

  // 05 회고
  retro: {
    learned: [
      'REST API · 작성자 권한 · JWT · 요청 인터셉터까지 앞뒤 인증 흐름을 끝까지 연결 → 이후 AI 서빙 API를 백엔드에 붙일 때 쓴 웹 기본기',
      '외부 인증 라이브러리는 요구하는 의존 설정(allauth · sites)부터 확인하는 편이 빠름',
    ],
    lacking: [
      'requirements.txt에 django-allauth 누락 → 새 환경에서는 수동 설치 필요',
      'SECRET_KEY가 코드에 그대로 남음',
      'deprecated 설정(ACCOUNT_EMAIL_REQUIRED) 미교체',
    ],
    next: [
      '의존성 버전 고정과 환경 변수 분리를 제출 전에 확인',
      '새 환경에서 내려받아 실행되는지 컨테이너로 검증 (이후 팀 프로젝트부터 적용)',
    ],
  },
  links: [
    { label: '팀 GitLab 저장소 (ThRead)', href: 'https://lab.ssafy.com/dlwjdgns0709/12-pjt', access: 'ssafy' },
    { label: '개인 Fork 저장소 (ThRead)', href: 'https://lab.ssafy.com/gyals7056/12-pjt', access: 'ssafy' },
  ],
  todo: ['화면 캡처 2~3장 (로컬 실행 후, 선택)'],
};
