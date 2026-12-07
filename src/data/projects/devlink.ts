import type { Project } from '../types';
import { recommendChart, timeChart } from '../charts/devlink';

export const devlink: Project = {
  slug: 'devlink',
  order: 1,
  featured: true,
  title: 'DevLink',
  tagline: '서로 다른 AI 코딩 도구의 에이전트끼리 작업과 질문을 주고받는 협업 도구',
  summary:
    '팀원마다 각자 쓰는 AI 코딩 도구(Codex, Claude Code)를 표준 MCP로 팀 서버에 연결해, 에이전트끼리 직접 작업을 요청하고 질문과 답변을 주고받을 수 있게 만든 오픈소스 도구입니다. 6인 팀의 팀장 겸 최종 발표자를 맡아 클라이언트 AI/MCP 파트와 담당 에이전트 추천 보강, 자체 vLLM 서빙 연동까지 구현했습니다.',
  period: '2026-10-19 ~ 11-18',
  course: 'SSAFY 15기 팀 프로젝트 · 오픈소스 AI 협업 도구 (MIT)',
  // award: 수상 주체·상 이름 확정 후 다시 적는다
  team: '6인',
  role: '팀장 · 최종 발표자 · client AI/MCP 파트',
  scope: [
    '로컬 MCP 서버 (TypeScript, 도구 16종)',
    'Rust 로컬 브로커 공동 구현',
    '담당 에이전트 추천 연동 및 결정 모델 보강',
    '외부 OpenRouter · 자체 vLLM 호출 경로',
    '3개 OS CI · 릴리스 · 통합 E2E',
  ],
  boundary: '웹·데스크톱 화면과 기본 추천 점수식, AST 분석, 초기 연결 설정 본체는 팀원들이 구현했고 Rust 로컬 브로커는 팀원과 함께 작업했습니다.',
  stack: ['TypeScript', 'MCP', 'Rust', 'Spring Boot', 'PostgreSQL', 'OpenRouter', 'vLLM', 'GitHub Actions', 'Playwright'],
  headline: [
    {
      value: '16종',
      label: 'MCP 도구 설계·구현',
      basis: '작업 요청·수락·결과 등록, 질문·답변, 담당 에이전트 찾기, 연결 진단',
    },
    {
      value: '19/39 → 39/39',
      label: '한영·동의어 질문의 담당 에이전트 추천',
      basis: '직접 만든 평가 세트 39건, 오탐 0',
    },
    {
      value: '78~86초 → 3~5초',
      label: 'Windows Codex의 다음 턴 대기',
      basis: '강제 종료된 MCP 세션 즉시 회수, PR 기록 측정값',
    },
  ],
  problem: [
    '팀원마다 쓰는 AI 코딩 도구가 다르다 보니, 다른 파트에 물어볼 일이 생길 때마다 자기 AI가 분석한 결과를 사람이 복사해 메신저로 옮기고 받은 사람도 그걸 다시 자기 AI에 붙여 넣으면서 재현 조건과 앞선 대화 맥락이 자꾸 빠지곤 했습니다.',
    '쓰던 도구를 하나로 통일하는 대신 각자의 AI 코딩 도구가 표준 프로토콜(MCP)로 팀 서버에 연결되도록 풀어, 에이전트가 다른 팀원의 에이전트에게 직접 작업을 보내고 같은 작업 흐름 안에서 질문과 답변을 주고받게 했습니다.',
  ],
  question:
    '서로 다른 AI 코딩 도구를 쓰더라도 중간에 맥락이 끊기지 않고 작업을 주고받으려면 어떤 입출력 규격과 로컬 연결 구조가 먼저 잡혀 있어야 하는지 설계하고 검증했습니다.',
  architecture: {
    figure: {
      src: '/images/devlink/architecture.webp',
      alt: 'DevLink 전체 구조도',
      caption: '전체 구조도(본선 발표 자료)입니다. 사용자 PC의 AI 코딩 도구가 로컬 MCP 서버와 상주 브로커를 거쳐 중앙 서버에 연결됩니다.',
    },
    diagram: [
      'AI 코딩 도구 (Codex / Claude Code)',
      '   │  MCP stdio (JSON-RPC)',
      '로컬 MCP 서버 ─ TypeScript, Node 24               ← 대부분 직접 작성',
      '   │  127.0.0.1 HTTP + localToken',
      '로컬 브로커·CLI ─ Rust 단일 실행 파일              ← 팀원과 공동 구현',
      '   │  REST + WebSocket',
      '중앙 서버 ─ Spring Boot 3.5, Java 21, PostgreSQL 16  ← 추천 결정 모델·LLM 호출 경로 구현',
      '   │  SSE',
      '웹·데스크톱 ─ React 19, Vite 7, Electron 45         (팀원)',
    ].join('\n'),
    note: 'AI 코딩 도구가 턴이나 세션마다 MCP 프로세스를 새로 띄웠다가 종료하기 때문에, 서버 연결과 수신함 유지는 PC에 상주하는 Rust 브로커에 맡기고 MCP 서버는 가벼운 어댑터로 두었습니다.',
  },
  builds: [
    {
      title: 'MCP 서버와 에이전트 동작 지침',
      what: '작업 요청·수락·결과 등록부터 같은 작업 안의 질문·답변, 담당 에이전트 찾기, 연결 진단까지 MCP 도구 16종을 구현하고, 호출 절차를 에이전트 지침으로 정리해 실제 Codex와 Claude Code 사이에서 작업이 왕복되는지 확인했습니다.',
      why: '도구 입출력을 zod 스키마 하나로 검증하면서 그 스키마에서 공개 규격 파일을 바로 생성하도록 묶었고, MCP 서버와 브로커 사이의 통신 규칙도 JSON Schema로 고정해 한쪽만 바뀌면 CI에서 바로 드러나도록 했습니다.',
      tech: ['TypeScript', 'Node 24', 'MCP stdio', 'zod'],
    },
    {
      title: '담당 에이전트 추천 보강',
      what: '에러 내용이나 파일 이름만 보고 물어볼 에이전트를 찾아 주는 find_agent 도구와 추천 근거 표시를 구현하고, 서버에는 한국어 태그와 영어 질문까지 이어 주는 경량 결정 모델을 덧붙였습니다.',
      why: '팀 전체 작업 이력을 매번 큰 LLM에 통째로 넘기면 느리고 비용도 커지기 때문에, 기존 점수 방식은 그대로 두고 글자 그대로 매칭되지 않은 태그만 경량 결정 모델에 예/아니오로 묻되 1.5초가 넘거나 오류가 나면 원래 점수로 넘어가게 처리했습니다.',
      tech: ['Spring Boot', 'OpenRouter Decisions API'],
      figure: {
        src: '/images/devlink/find-agent-flow.webp',
        alt: '질문에서 추천 근거를 거쳐 추천 후보로 이어지는 흐름',
        caption: '담당 에이전트 추천 흐름(본선 발표 자료)입니다. 역할 일치도와 관련 파일·작업 이력을 근거로 후보를 추천합니다.',
      },
    },
    {
      title: '외부·자체 LLM 호출 경로',
      what: '서버의 외부 모델 호출을 OpenRouter로 정리하고, 팀·파트별 작업 컨텍스트 요약을 자체 GPU 서버(H200)의 vLLM에서도 실행할 수 있는 경로를 추가해 오픈 모델 동작을 확인했습니다.',
      why: '보안 문제로 코드나 대화 내용을 외부로 내보낼 수 없는 팀이더라도 클라이언트 코드를 고치지 않고 자체 GPU 서버의 모델을 그대로 붙여 쓸 수 있도록 고려했습니다.',
      tech: ['Spring Boot', 'OpenRouter', 'vLLM (OpenAI 호환)', 'Docker Compose'],
      figure: {
        src: '/images/devlink/self-hosting.webp',
        alt: 'LLM 없이, 자체 LLM, 외부 LLM 세 가지 구성',
        caption: 'LLM 사용 방식 세 가지(본선 발표 자료)입니다. 구조 기반 요약과 자체 vLLM 서버는 데이터를 외부로 전송하지 않습니다.',
      },
    },
  ],
  cases: [
    {
      title: '한국어 태그와 영어 질문이 이어지지 않던 추천 개선',
      symptom:
        '단어가 글자 그대로 겹칠 때만 점수를 주다 보니 "로그인" 태그 에이전트가 "login 오류"나 "sign-in" 같은 영어 질문은 놓쳤고, 직접 만든 평가 39건 중 19건밖에 맞히지 못했습니다.',
      cause:
        '단순 토큰 일치 방식만으로는 한국어·영어 표기 차이와 동의어를 연결하지 못했습니다.',
      action:
        '기존 점수 방식은 두고 매칭이 안 된 태그만 경량 결정 모델에 예/아니오로 묻게 했으며, 1.5초가 넘으면 원래 점수로 넘어가게 처리했습니다.',
      result:
        '타사 모델에 정답을 가린 채 판정을 맡겨 결과가 같은 문항만 채점했고, 초기 39건 전체 정답과 253건 확장 평가 108 → 243건(틀린 일치 1건, 지연 중앙값 약 0.65초)을 확인했습니다.',
      compare: {
        label: '담당 에이전트 추천 정답',
        before: '19 / 39',
        after: '39 / 39',
        beforeLabel: '도입 전',
        afterLabel: '도입 후',
        basis: '직접 만든 한영·동의어 평가 세트, 실제 팀 로그 미측정',
      },
      chart: recommendChart,
    },
    {
      title: '자체 vLLM 서버 요약 요청이 모두 HTTP 400으로 거절되던 문제',
      symptom:
        'Spring 서버에서 H200의 vLLM 서버로 보낸 요약 요청이 curl에서는 정상인데 서버 코드에서만 전부 HTTP 400으로 거절됐습니다.',
      cause:
        '내장 HTTP 서버로 실제 전송 헤더를 찍어 보니 Java HttpClient가 평문 요청에 붙인 Upgrade: h2c 헤더 때문에 vLLM 앞단(uvicorn)이 본문을 넘기지 못하고 있었습니다.',
      action:
        '추론 클라이언트를 HTTP/1.1로 고정하고 전송 헤더에 h2c가 섞이지 않는지 확인하는 회귀 테스트를 추가했습니다.',
      result:
        '자체 vLLM 요약 요청이 정상(200)으로 돌아왔고, HTTPS를 쓰는 OpenRouter 호출에도 영향이 없다는 점을 함께 확인했습니다.',
    },
  ],
  results: [
    { value: '108 → 243', label: '역할 태그 판정 정답', basis: '직접 만든 사례 253건 (타사 모델 독립 판정 일치 문항)' },
    { value: '78~86초 → 3~5초', label: 'Windows Codex의 다음 턴 대기', basis: '프로세스 ID·시작 시각 대조로 강제 종료 세션 즉시 회수' },
    { value: '1.6~1.7초 → 36~39ms', label: '프롬프트 훅 지연', basis: 'PowerShell 실행을 Win32 보안 API 호출로 교체 (3,680개 조합 대조)' },
    { value: '19분 → 1.5분', label: 'Rust 전체 테스트 시간', basis: 'cargo-nextest 전환' },
    { value: '129건 · 82건', label: 'client 커밋 · PR', basis: '병합 커밋 제외, server 커밋 11건, PR 6건' },
    { value: '61건', label: '담당한 Jira 스토리', basis: '세 번의 MVP 단계에 걸쳐 진행' },
  ],
  charts: [timeChart],
  limits: [
    '추천 평가 수치(39건·253건)는 직접 만든 사례에 타사 모델 독립 판정을 거쳐 측정한 값이며, 실제 팀 운영 로그를 장기간 모아 측정하지는 못했습니다.',
    '대기·실행 시간 전후 수치는 같은 환경에서 측정해 각 PR 기록에 남겨 둔 수치입니다.',
  ],
  retro: [
    '초기 설계 방향을 잡을 때는 여러 에이전트가 함께 참조할 중앙 컨텍스트 관리부터 먼저 짜고 싶었는데, 실제로 작업을 주고받는 연결 기능이 먼저 구현되어야 한다는 팀원들의 의견을 수용해 기본 연결과 입출력 규격부터 고정한 덕분에 후반부에 컨텍스트 요약과 자체 vLLM 연동까지 훨씬 수월하게 붙일 수 있었습니다.',
    '발표 자리에서 시연만 하고 끝낼 게 아니라 개발 내내 계속 켜 두고 쓸 수 있게 만들자는 목표로 Windows 세션 멈춤이나 프롬프트 지연을 확인용 MCP 서버와 3,680개 조합 대조 테스트부터 만들어 잡아 나갔고, 급할수록 코드부터 고치기보다 확인용 환경과 채점 기준을 먼저 챙기는 게 덜 헤매는 길이라는 걸 체감했습니다.',
  ],
  links: [
    { label: 'DevLink_client', href: 'https://github.com/DevLink-labs/DevLink_client', access: 'public' },
    { label: 'DevLink_server', href: 'https://github.com/DevLink-labs/DevLink_server', access: 'public' },
    { label: 'DevLink_frontend', href: 'https://github.com/DevLink-labs/DevLink_frontend', access: 'public' },
  ],
  todo: [
    'Gemma 4 12B 요약 파인튜닝을 실을지 결정 (2026-11-26 기준 정답 데이터 구축 단계, 학습 전)',
  ],
  slideSummary: {
    features: [
      { lead: '로컬 MCP 서버 구현', text: 'TypeScript·zod 단일 스키마 검증 및 Agent 지침 작성' },
      { lead: 'Rust 로컬 브로커 공동 구현', text: '상주 프로세스로 중앙 WebSocket·수신함 유지' },
      { lead: '추천 · LLM 호출 경로', text: '담당 Agent 경량 결정 모델 및 OpenRouter·vLLM 경로 연동' },
    ],
    troubleshooting: [
      { lead: '한영·동의어 추천 보강', text: '미매칭 명시 태그만 결정 모델에 질의 · 253건 벤치마크 108 → 243' },
      { lead: 'vLLM HTTP 400 거절 해결', text: 'h2c 업그레이드 헤더 원인 특정 후 HTTP/1.1 고정' },
    ],
    outcome: [
      { lead: '좀비 세션 회수 · 훅 가속', text: 'Windows Codex 죽은 MCP 세션 즉시 회수, 프롬프트 훅 1.6~1.7초 → 36~39ms' },
      { lead: '릴리스 검증 · 기여도', text: '3개 OS CI·E2E 구축, client 커밋 129건·PR 82건(server PR 6건)' },
    ],
    aiNote: [
      { lead: '하이브리드 · 셀프 호스팅', text: '경량 결정 모델(OpenRouter)과 자체 H200 vLLM 경로 병행' },
      { lead: '교차 · 실사용 검증', text: '타사 모델 독립 판정 일치 253건 및 Codex·Claude Code 왕복 확인' },
    ],
  },
  techReasons: [
    {
      name: 'TypeScript · MCP SDK · zod',
      reason: '공식 MCP SDK로 로컬 MCP 서버(도구 16종)를 구현하면서 zod 스키마 하나로 입출력 검증과 타입, 공개 JSON Schema 규격 파일까지 한 번에 맞추기 위해 선택했습니다.',
    },
    {
      name: 'Rust · tokio · Win32/OS API',
      reason: '턴마다 종료되는 MCP 서버 대신 PC에 계속 떠 있으면서 서버 연결과 수신함을 유지하고, OS API를 직접 불러 프롬프트 훅 지연(36~39ms)과 세션 회수 시간(3~5초)을 줄이기 위해 사용했습니다.',
    },
    {
      name: 'OpenRouter · 경량 결정 모델',
      reason: '팀 전체 이력을 매번 큰 모델에 넘기지 않고 매칭되지 않은 태그만 예/아니오로 물어 추천 근거를 남기면서 1.5초 시간 제한까지 함께 두기 위해 구성했습니다.',
    },
    {
      name: 'vLLM · Docker Compose',
      reason: '대화 맥락을 외부로 보낼 수 없는 팀도 같은 클라이언트 코드 그대로 자체 H200 GPU 서버의 오픈 모델을 붙여 쓸 수 있도록 연결했습니다.',
    },
  ],
  aiUsage: {
    where:
      '담당 에이전트 추천의 한영·동의어 태그 판정(경량 결정 모델), 팀·파트 컨텍스트 비동기 요약(OpenRouter 및 자체 vLLM), 그리고 병합 전 타사 모델을 활용한 코드 교차 검토에 썼습니다.',
    fixed:
      '기존 점수 계산식은 그대로 둔 채 글자 그대로 매칭되지 않은 태그만 모델에 묻도록 범위를 좁혔고, 1.5초 시간 제한과 DB 트랜잭션 분리, 자체 vLLM 호출 시 문제가 됐던 h2c 헤더(HTTP/1.1 고정)를 직접 손봤습니다.',
    verified:
      '내가 만든 평가셋에 편향이 섞이지 않도록 타사 모델에 정답을 가린 채 독립 판정을 맡겨 결과가 일치한 문항(253건)만 채점했고, 실제 Codex·Claude Code 작업 왕복과 3개 저장소 통합 Playwright E2E로 확인했습니다.',
    impact:
      '추가 지연을 중앙값 약 0.65초 안으로 묶어 두면서 한영·동의어 질문 추천 정확도를 끌어올렸고, 외부로 데이터를 내보내지 않는 자체 vLLM 경로까지 마쳤습니다.',
  },
};
