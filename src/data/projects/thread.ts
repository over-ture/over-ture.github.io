import type { Project } from '../types';

export const thread: Project = {
  slug: 'thread',
  order: 4,
  featured: false,
  title: 'ThRead',
  tagline: '책으로 이어지는 독서 기록 커뮤니티',
  summary:
    '도서 정보를 보고 독서 기록을 남기며 댓글과 좋아요로 소통하는 웹 서비스. 2인 하루 과제에서 게시글·댓글·좋아요·회원 인증 API와 Vue 화면의 실제 API 연동을 맡았다.',
  period: '2026-06-12 (1일)',
  course: 'SSAFY 15기 1학기 프로젝트 과제',
  team: '2인 페어',
  role: '게시글·인증 API, Vue 연동',
  scope: ['게시글·댓글·좋아요 REST API', '회원가입 확장과 JWT 로그인', 'Vue 화면의 실제 API 연동'],
  boundary: '기본 코드(모델·fixture·Vue 골격)와 홈·도서 목록·도서 상세 화면은 팀원이 만들었다.',
  stack: ['Django 5.2', 'Django REST Framework', 'dj-rest-auth', 'SimpleJWT', 'Vue 3', 'Pinia', 'Axios'],
  headline: [
    { value: '6종', label: '게시글·댓글·좋아요 REST API', basis: '작성자 권한 검사 포함' },
  ],
  problem: [
    'AI 작업은 없다. 모델을 서비스에 붙이기 전에 필요한 웹 기본기(REST API, 인증, 프론트 연동)를 다진 하루 과제다.',
  ],
  builds: [
    {
      title: '게시글·댓글·좋아요 API',
      what: '게시글 작성·조회·수정·삭제, 좋아요 토글, 댓글 작성·삭제 API 6종을 만들었다. 게시글 직렬화에 도서 제목, 좋아요 수, 댓글 목록을 넣어 화면이 요청 한 번으로 상세를 그린다.',
      why: '수정·삭제는 작성자만 할 수 있어야 한다. 비로그인 작성은 401, 다른 사람의 글 삭제는 403을 돌려준다.',
      tech: ['Django REST Framework', 'SQLite'],
    },
    {
      title: '회원가입 확장',
      what: '기본 계정 정보에 더해 나이, 성별, 독서량, 프로필 사진, 관심 장르(M:N)를 가입할 때 함께 받는다.',
      why: '계정과 추가 프로필이 한 번에 저장되도록 저장을 transaction.atomic으로 묶었다.',
      tech: ['dj-rest-auth', 'django-allauth', 'SimpleJWT'],
    },
    {
      title: 'Vue 화면의 실제 API 연동',
      what: '로그인·회원가입 화면을 새로 만들고, 게시글 목록·상세·작성 화면이 localStorage 가짜 데이터 대신 실제 API를 쓰도록 바꿨다.',
      why: '라우터 가드로 비로그인 사용자의 글쓰기 진입을 막았다.',
      tech: ['Vue 3', 'Pinia', 'Vue Router', 'Axios'],
    },
  ],
  cases: [
    {
      title: 'Axios 인스턴스에 토큰이 붙지 않았다',
      symptom:
        '로그인 후 axios.defaults.headers.common에 토큰을 넣었는데, axios.create()로 만든 API 인스턴스의 요청에는 인증 헤더가 바로 반영되지 않았다.',
      cause: '인스턴스는 생성 시점의 기본값을 바탕으로 동작해, 이후의 전역 변경을 그대로 따라가지 않는다.',
      action: '요청 인터셉터에서 매 요청마다 저장된 토큰을 읽어 Authorization 헤더를 넣도록 바꿨다.',
      result: '인터셉터로 바꿔 해결했다. 2026-12 재검증에서는 백엔드 API와 프론트 빌드만 다시 확인했고, 브라우저에서 이 흐름을 다시 돌리지는 않았다.',
    },
  ],
  results: [
    { value: '201', label: '회원가입 → JWT → 추가 프로필 저장', basis: '2026-12 저장소를 새로 받아 재실행' },
    { value: '401 / 403', label: '비로그인 작성 / 타인 게시글 삭제', basis: '같은 재실행에서 확인' },
    { value: '통과', label: '프론트 npm ci + vite build', basis: '같은 재실행에서 확인' },
  ],
  limits: [
    'requirements.txt에 django-allauth가 빠져 있어 새 환경에서 바로 실행되지 않는다. 수동 설치 후에는 정상 동작한다.',
    'SECRET_KEY가 settings에 하드코딩되어 있다. 환경 변수로 분리해야 한다.',
  ],
  links: [
    { label: '팀 저장소 12-pjt', href: 'https://lab.ssafy.com/dlwjdgns0709/12-pjt', access: 'ssafy' },
  ],
  todo: ['화면 캡처 2~3장 (로컬 실행 후, 선택)'],
};
