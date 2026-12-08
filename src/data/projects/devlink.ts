import type { Project } from '../types';
import { recommendChart, timeChart } from '../charts/devlink';

const client = 'https://github.com/DevLink-labs/DevLink_client';
const server = 'https://github.com/DevLink-labs/DevLink_server';

export const devlink: Project = {
  slug: 'devlink',
  order: 1,
  featured: true,
  title: 'DevLink',
  tagline: '서로 다른 AI 코딩 도구의 에이전트끼리 작업과 질문을 주고받는 협업 도구',
  // 검색·공유용 설명 (화면에는 나오지 않는다)
  summary:
    '각자 쓰는 AI 코딩 도구(Codex, Claude Code)를 표준 MCP로 팀 서버에 연결해 에이전트끼리 작업 요청과 질문·답변을 주고받는 오픈소스 협업 도구. 6인 팀의 팀장으로 client AI/MCP 파트, 담당 에이전트 추천 보강, 자체 vLLM 연동 담당.',
  period: '2026-10-19 ~ 11-18',
  course: 'SSAFY 15기 팀 프로젝트 · 오픈소스 (MIT)',
  // award: 수상 주체·상 이름 확정 후 다시 적는다
  team: '6인',
  role: '팀장 · 최종 발표자 · client AI/MCP 파트',
  stack: ['TypeScript', 'MCP', 'Rust', 'Spring Boot', 'PostgreSQL', 'OpenRouter', 'vLLM', 'GitHub Actions', 'Playwright'],
  // 홈 카드에는 앞의 2개만 나온다
  headline: [
    {
      value: '16종',
      label: 'MCP 도구 설계·구현',
      basis: '작업 요청·수락·결과 등록, 질문·답변, 담당 에이전트 찾기, 연결 진단',
    },
    {
      value: '19건 → 39건',
      label: '담당 에이전트 추천 정답 (평가 39건 중)',
      basis: '직접 만든 한영·동의어 평가 세트',
    },
    {
      value: '78~86초 → 3~5초',
      label: 'Windows Codex의 다음 턴 대기',
      basis: '강제 종료된 MCP 세션 즉시 회수, PR 기록 측정값',
    },
  ],

  // 01 개요
  overview: {
    background: 'AI 코딩 도구가 팀원마다 달라, 파트 간 질문 때마다 사람이 AI 분석 결과를 복사해 전달 → 재현 조건·대화 맥락 누락',
    goal: '도구 통일 없이, 표준 프로토콜(MCP)로 에이전트끼리 작업과 질문을 직접 주고받기',
    features: [
      '에이전트 간 작업 요청 → 수락 → 결과 등록',
      '같은 작업 안에서 질문·답변',
      '에러·파일 이름으로 담당 에이전트 추천',
      '새 작업·질문 자동 알림',
      '외부 전송 없는 셀프 호스팅 (자체 vLLM)',
    ],
  },
  architecture: {
    figure: {
      src: '/images/devlink/architecture.webp',
      alt: 'DevLink 전체 구조도',
      caption: '전체 구조도 (본선 발표 자료)',
    },
  },

  // 02 내가 한 일
  scopeMap: [
    { name: 'AI 코딩 도구', detail: 'Codex · Claude Code', owner: 'external' },
    { name: '로컬 MCP 서버', detail: 'TypeScript · 도구 16종', owner: 'mine' },
    { name: '로컬 브로커 · CLI', detail: 'Rust 상주 프로세스', owner: 'shared' },
    { name: '중앙 서버', detail: '추천 결정 모델 · LLM 경로 담당 (점수식 · 요약은 팀원)', owner: 'shared' },
    { name: '웹 · 데스크톱', detail: 'React · Electron', owner: 'team' },
  ],
  builds: [
    {
      title: 'MCP 서버와 에이전트 동작 지침',
      what: 'Codex · Claude Code가 같은 도구 16종으로 작업을 주고받는 로컬 MCP 서버',
      why: 'TypeScript = MCP 공식 SDK 우선 지원. zod = 스키마 하나로 검증·타입·공개 규격 생성',
      how: [
        'MCP는 가벼운 어댑터, 연결·수신함은 상주 브로커로 분리',
        'MCP ↔ 브로커 규칙을 JSON Schema로 고정, 어긋나면 CI 실패',
      ],
      outputs: [
        { label: '서버 기반 #3', href: client + '/pull/3' },
        { label: '에이전트 지침 #9', href: client + '/pull/9' },
        { label: '왕복 검증 #13', href: client + '/pull/13' },
      ],
      groups: [
        { label: '작업', items: ['생성', '조회', '결과 조회', '상태 변경', '완료'] },
        { label: '질문·답변', items: ['질문', '답변'] },
        { label: '탐색·맥락', items: ['담당 찾기', '팀 맥락', '새 알림'] },
        { label: '연결·관리', items: ['등록', '갱신', '목록', '내 문맥', '연결 진단', 'ping'] },
      ],
    },
    {
      title: '담당 에이전트 추천 보강',
      what: '에러·파일 이름으로 담당을 찾는 find_agent 도구 + 한영·동의어를 잇는 결정 모델',
      why: '전체 이력을 큰 LLM에 넘기면 느리고 비쌈 → 글자로 안 맞은 태그만 경량 모델에 질의',
      how: ['추천 결과에 점수·근거·접속 상태 표시', '고른 후보에게 바로 작업 전달'],
      outputs: [
        { label: 'find_agent #104', href: client + '/pull/104' },
        { label: '결정 모델 server #98', href: server + '/pull/98' },
      ],
      figure: {
        src: '/images/devlink/find-agent-flow.webp',
        alt: '질문에서 추천 근거를 거쳐 추천 후보로 이어지는 흐름',
        caption: '담당 에이전트 추천 흐름 (본선 발표 자료)',
      },
    },
    {
      title: '외부·자체 LLM 호출 경로',
      what: '컨텍스트 요약을 OpenRouter와 자체 GPU 서버(vLLM) 양쪽에서 실행하는 경로',
      why: '코드·대화를 외부로 못 보내는 팀도 코드 수정 없이 자체 모델 사용 (OpenAI 호환)',
      how: [
        '외부 모델 호출을 OpenRouter 하나로 통일',
        'vLLM의 HTTP 400 원인(Upgrade: h2c 헤더) 특정 → HTTP/1.1 고정 + 회귀 테스트',
      ],
      outputs: [
        { label: 'vLLM 경로 server #101', href: server + '/pull/101' },
        { label: 'HTTP 400 이슈 server #103', href: server + '/issues/103' },
      ],
      figure: {
        src: '/images/devlink/self-hosting.webp',
        alt: 'LLM 없이, 자체 LLM, 외부 LLM 세 가지 구성',
        caption: 'LLM 사용 방식 세 가지 (본선 발표 자료)',
      },
    },
  ],
  aiSplit: {
    delegated: ['한영·동의어 태그 판정 (경량 결정 모델)', '팀·파트 컨텍스트 요약', '병합 전 코드 교차 검토 (타사 모델)'],
    decided: ['모델에 묻는 범위와 시간 제한', '모델은 일치를 추가만, 기존 점수식은 불변'],
    verified: ['정답을 가린 타사 모델 독립 판정 → 일치 문항만 채점', '실제 Codex ↔ Claude Code 왕복 · 통합 E2E'],
  },

  // 03 트러블슈팅
  cases: [
    {
      title: '한국어 태그와 영어 질문이 이어지지 않던 추천',
      symptom: '"로그인" 태그 에이전트가 "login 오류" 질문을 놓침. 평가 39건 중 19건만 정답',
      cause: '글자가 겹칠 때만 점수 → 한영 표기 차이·동의어 연결 불가',
      options: [
        { name: '전체 이력을 LLM에 넣어 추천', verdict: '느리고 비쌈, 근거 설명 어려움' },
        { name: '평가셋에 맞춰 임계값 조정', verdict: '과적합 우려' },
        { name: '안 맞은 태그만 경량 모델에 질의', verdict: '점수식·응답 형식 유지', picked: true },
      ],
      action: '미매칭 태그만 예/아니오 질의. 1.5초 초과·오류 시 기존 점수로 폴백, 모델 호출은 DB 트랜잭션 밖',
      result: '추가 지연 중앙값 약 0.65초. 부작용: 틀린 일치 1건, 담당 외 동시 추천 7건 (확장 평가 253건)',
      compare: {
        label: '첫 평가 세트 정답 (39건 중)',
        before: '19건',
        after: '39건',
        beforeLabel: '도입 전',
        afterLabel: '도입 후',
      },
      chart: recommendChart,
      refs: [
        { label: 'server PR #98', href: server + '/pull/98' },
        { label: 'server PR #110', href: server + '/pull/110' },
      ],
    },
    {
      title: 'Windows Codex에서 다음 턴이 83초씩 멈추던 문제',
      symptom: '턴이 끝난 뒤 다음 턴에서 SESSION_CONFLICT, 78~86초 대기. Claude Code에서는 미발생',
      cause: '확인용 MCP 서버로 종료 방식을 기록 → Codex는 자식 프로세스를 강제 종료, 세션 반납 기회 없음',
      options: [
        { name: 'MCP 서버에서 종료 신호 처리', verdict: '신호·exit 기록이 전혀 없어 불가' },
        { name: 'PID만으로 생존 확인', verdict: 'PID 재사용 시 오판' },
        { name: '브로커가 PID + 시작 시각 대조', verdict: '죽은 세션만 즉시 회수', picked: true },
      ],
      action: '브로커가 1초 주기로 OS API로 생존 확인. 상태를 못 읽으면 기존 90초 점유 규칙 유지',
      result: '두 도구 통합 검증 시나리오 4.3분 → 1.8분. Claude Code 턴은 3~4초 → 4~5초로 유지',
      compare: {
        label: 'Codex 다음 턴 대기',
        before: '78~86초',
        after: '3~5초',
        beforeLabel: '수정 전',
        afterLabel: '수정 후',
        basis: '직전 턴이 codex exec인 경우, PR #111 측정값',
      },
      refs: [
        { label: 'Issue #108', href: client + '/issues/108' },
        { label: 'PR #111', href: client + '/pull/111' },
      ],
    },
    {
      title: '프롬프트마다 1.6초씩 걸리던 알림 훅',
      symptom: '파일 권한 확인 한 번마다 powershell · icacls · whoami 실행 → 프롬프트마다 도는 알림 훅이 1.6~1.7초',
      causeLabel: '검토 과정',
      cause: '외부 프로그램 실행 자체가 비용. 보안 동작이 달라지지 않게 판정 정책은 그대로, 호출 방식만 교체',
      action: 'Win32 보안 API 직접 호출. 기존 구현과 3,680개 조합(소유자 5 × DACL 23 × 모드 32)의 판정 일치 대조',
      result: 'MCP 설정 통합 테스트 92.58초 → 2.26초, Rust 전체 테스트 약 19분 → 약 1.5분',
      compare: {
        label: '알림 훅 실행 시간',
        before: '1,629~1,698ms',
        after: '36~39ms',
        beforeLabel: '수정 전',
        afterLabel: '수정 후',
        basis: '같은 PC, 5회 실행',
      },
      refs: [
        { label: 'Issue #53', href: client + '/issues/53' },
        { label: 'PR #54', href: client + '/pull/54' },
        { label: 'PR #62', href: client + '/pull/62' },
      ],
    },
  ],

  // 04 성과
  results: [
    {
      value: '19건 → 39건',
      label: '담당 에이전트 추천 정답 (39건 중)',
      how: '안 맞은 태그만 경량 모델에 질의, 1.5초 넘으면 기존 점수로 폴백',
      basis: '직접 만든 한영·동의어 평가 세트',
    },
    {
      value: '78~86초 → 3~5초',
      label: 'Windows Codex의 다음 턴 대기',
      how: '확인용 MCP 서버로 종료 방식부터 기록 → 브로커가 죽은 세션 즉시 회수',
      basis: 'PR #111 측정값',
    },
    {
      value: '1.6~1.7초 → 36~39ms',
      label: '프롬프트 알림 훅 실행 시간',
      how: '외부 프로그램 실행을 OS API 호출로 교체, 3,680개 조합으로 동일 동작 검증',
      basis: '같은 PC, 5회 실행',
    },
    {
      value: '129건 · 82건',
      label: 'client 커밋 · PR',
      how: 'MVP 3단계로 나눠 단계마다 실제 두 도구 왕복으로 검증',
      basis: '병합 커밋 제외. Jira 스토리 61건',
    },
  ],
  charts: [timeChart],
  achievements: [
    { label: '오픈소스 공개', text: '3개 저장소 MIT 라이선스 공개' },
    { label: '배포', text: 'Windows · macOS · Linux 실행 파일 릴리스 (v0.1.5)' },
    { label: '발표', text: '팀장으로 최종 발표, 90초 소개 영상 제작' },
  ],

  // 05 회고
  retro: {
    learned: [
      '급할수록 코드보다 확인용 환경과 채점 기준 먼저',
      '팀 의견대로 연결·입출력 규격부터 고정 → 후반 요약·자체 vLLM이 수월하게 연결',
    ],
    lacking: [
      '추천 평가는 직접 만든 사례 기준, 실제 팀 운영 로그로는 미측정',
      '결정 모델 부작용(틀린 일치 1건, 담당 외 동시 추천 7건) 잔존',
    ],
    next: [
      '추천 결과·채택 여부를 로그로 남겨 운영 데이터로 평가셋 갱신',
      '수정 전에 재현·측정 환경부터 만드는 순서를 기본 절차로',
    ],
  },
  links: [
    { label: 'DevLink_client', href: client, access: 'public' },
    { label: 'DevLink_server', href: server, access: 'public' },
    { label: 'DevLink_frontend', href: 'https://github.com/DevLink-labs/DevLink_frontend', access: 'public' },
  ],
  todo: [
    '회고 "다음엔 이렇게" 2줄은 한계에서 뽑은 초안 → 본인 생각으로 확인·수정',
    '수상 주체·상 이름 확정되면 award와 대외 성과(achievements)에 추가',
    'GitHub 스타 수를 대외 성과에 넣을지 결정',
    'Gemma 4 12B 요약 파인튜닝을 실을지 결정 (2026-11-26 기준 정답 데이터 구축 단계, 학습 전)',
  ],
};
