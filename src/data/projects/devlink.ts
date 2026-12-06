import type { Project } from '../types';
import { recommendChart, timeChart } from '../charts/devlink';

export const devlink: Project = {
  slug: 'devlink',
  order: 1,
  featured: true,
  title: 'DevLink',
  tagline: 'AI 코딩 도구의 Agent끼리 일을 주고받게 하는 협업 도구',
  summary:
    '각자 쓰는 AI 코딩 도구(Codex, Claude Code)를 MCP로 팀 서버에 연결해, 개발자의 AI Agent끼리 작업을 요청하고 질문·답변을 주고받게 합니다. 팀장과 최종 발표를 맡았고 client의 AI/MCP 파트를 구현했습니다.',
  period: '2026-10-19 ~ 11-18',
  course: 'SSAFY 15기 팀 프로젝트 · 오픈소스 AI 협업 도구 (MIT)',
  // award: 수상 주체·상 이름 확정 후 다시 적는다
  team: '6인',
  role: '팀장 · 최종 발표자 · client AI/MCP 파트',
  scope: [
    '로컬 MCP 서버 (TypeScript)',
    'Rust 로컬 브로커 연동',
    '담당 Agent 추천 연동',
    '서버의 추천 결정 모델과 LLM 호출 경로',
    'CI·릴리스·E2E',
  ],
  boundary: '웹·데스크톱 화면, 추천 점수식과 AST 분석, 연결 설정 본체는 팀원이 구현했고 Rust 브로커는 공동으로 작업했습니다.',
  stack: ['TypeScript', 'MCP', 'Rust', 'Spring Boot', 'PostgreSQL', 'OpenRouter', 'vLLM', 'GitHub Actions', 'Playwright'],
  headline: [
    {
      value: '16종',
      label: 'MCP 도구 설계·구현',
      basis: '작업 생명주기, 질문·답변, 담당 Agent 탐색, 연결 진단',
    },
    {
      value: '19/39 → 39/39',
      label: '한영·동의어 질문의 담당 Agent 추천',
      basis: '직접 만든 평가 세트 39건, 오탐 0',
    },
    {
      value: '83초 → 3~5초',
      label: 'Windows Codex의 다음 턴 대기',
      basis: '죽은 MCP 세션 즉시 회수, PR 기록 측정값',
    },
  ],
  problem: [
    '팀원마다 쓰는 AI 코딩 도구가 다릅니다. 다른 파트에 물어볼 일이 생기면 사람이 자기 AI의 분석 결과를 복사해 메신저로 보내고, 받은 사람은 그 내용을 다시 자기 AI에 붙여 넣습니다. 이 과정에서 재현 조건과 대화 맥락이 누락됩니다.',
    'DevLink는 도구를 통일하지 않고 각자의 AI가 표준 프로토콜(MCP)로 팀 서버에 연결되도록 했습니다. Agent가 다른 사람의 Agent에게 작업을 보내고, 같은 작업 맥락 안에서 질문하고 답을 받습니다.',
  ],
  question:
    '서로 다른 AI 코딩 도구의 Agent가 맥락을 잃지 않고 일을 주고받으려면 어떤 도구와 계약이 필요한지 설계하고 검증했습니다.',
  architecture: {
    figure: {
      src: '/images/devlink/architecture.webp',
      alt: 'DevLink 전체 구조도',
      caption: '전체 구조(본선 발표 자료)입니다. 사용자 PC의 AI 에이전트가 MCP 서버와 로컬 실행 프로그램을 거쳐 중앙 서버에 연결됩니다.',
    },
    diagram: [
      'AI Host (Codex / Claude Code)',
      '   │  MCP stdio (JSON-RPC)',
      '로컬 MCP 서버 ─ TypeScript, Node 24               ← 대부분 직접 작성',
      '   │  127.0.0.1 HTTP + localToken',
      '로컬 브로커·CLI ─ Rust 단일 실행 파일              ← 팀원과 공동 구현',
      '   │  REST + WebSocket',
      '중앙 서버 ─ Spring Boot 3.5, Java 21, PostgreSQL 16  ← 추천 결정 모델·LLM 호출 경로 구현',
      '   │  SSE',
      '웹·데스크톱 ─ React 19, Vite 7, Electron 45         (팀원)',
    ].join('\n'),
    note: 'AI Host는 MCP 프로세스를 턴이나 세션마다 실행했다가 종료합니다. 그래서 중앙 연결과 수신함은 상주하는 Rust 브로커가 맡고, MCP 서버는 얇은 어댑터로 두었습니다.',
  },
  builds: [
    {
      title: 'MCP 서버와 Agent 지침',
      what: '작업 생명주기, 같은 작업 안 질문·답변, 담당 Agent 탐색, 연결 진단 등 MCP 도구 16종을 구현했습니다. 요청·수락·결과 등록 절차를 Agent 지침으로 정리하고 실제 Codex와 Claude Code로 왕복 동작을 검증했습니다.',
      why: '도구 입출력을 zod 스키마 하나로 검증하고 그 스키마에서 공개 계약 파일을 생성합니다. MCP와 브로커 사이 규칙은 JSON Schema 계약으로 고정해 한쪽만 바뀌면 CI에서 실패하도록 했습니다.',
      tech: ['TypeScript', 'Node 24', 'MCP stdio', 'zod'],
    },
    {
      title: '담당 Agent 추천과 결정 모델',
      what: '에러 내용이나 파일 이름으로 질문할 Agent를 찾는 find_agent 도구와 후보 점수·근거 표시를 구현하고, 서버에는 경량 결정 모델 보강을 추가했습니다.',
      why: 'LLM에 팀 전체 이력을 넣어 추천을 맡기지 않았습니다. 기존 점수식은 유지하고 토큰으로 맞지 않은 명시 태그만 모델에 예/아니오로 질의합니다. 1.5초를 넘기거나 오류가 발생하면 토큰 일치만으로 계산합니다.',
      tech: ['Spring Boot', 'OpenRouter Decisions API'],
      figure: {
        src: '/images/devlink/find-agent-flow.webp',
        alt: '질문에서 추천 근거를 거쳐 추천 후보로 이어지는 흐름',
        caption: '담당 Agent 추천 흐름(본선 발표 자료)입니다. 역할 일치도와 관련 파일·작업 이력을 근거로 후보를 추천합니다.',
      },
    },
    {
      title: 'LLM 호출 경로와 셀프 호스팅',
      what: '서버의 모델 호출을 OpenRouter로 통일하고, 팀·파트 Context 요약을 셀프 호스팅 vLLM으로도 실행할 수 있는 경로를 추가했습니다. 팀 GPU 서버(H200)에 vLLM을 띄워 오픈 모델을 측정했습니다.',
      why: '대화 내용을 외부로 보내면 안 되는 팀도 같은 클라이언트 코드로 자체 GPU 서버의 모델을 사용할 수 있습니다.',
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
      title: '한국어 태그와 영어 질문 간 매칭 누락 개선',
      symptom:
        '"로그인" 태그 Agent가 "login 오류"·"sign-in" 질문에 추천되지 않았습니다.',
      cause:
        '단순 토큰 일치 방식이라 한영 표기와 동의어를 연결하지 못했습니다.',
      action:
        '미매칭 명시 태그만 경량 결정 모델에 질의하고, 1.5초 초과 시 토큰 점수로 폴백했습니다.',
      result:
        '초기 평가 세트 39건을 모두 맞혔고, 확장 253건 벤치마크도 108 → 243건으로 개선했습니다(중앙 지연 +0.65초).',
      compare: {
        label: '담당 Agent 추천 정답',
        before: '19 / 39',
        after: '39 / 39',
        beforeLabel: '도입 전',
        afterLabel: '도입 후',
        basis: '직접 만든 한영·동의어 평가 세트, 실제 팀 데이터 미측정',
      },
      chart: recommendChart,
    },
    {
      title: 'vLLM 요청 전체 HTTP 400 거절 원인 해결',
      symptom:
        'Spring에서 H200 vLLM 서버로 보낸 요약 요청이 전부 HTTP 400으로 거절됐습니다.',
      cause:
        'Java HttpClient의 Upgrade: h2c 헤더 때문에 uvicorn이 요청 본문을 넘기지 못했습니다.',
      action:
        '추론 클라이언트를 HTTP/1.1로 고정하고 h2c 헤더 부재 회귀 테스트를 추가했습니다.',
      result:
        'vLLM 요약 요청이 정상(200) 복구됐고, HTTPS 기반 OpenRouter 영향 없음도 확인했습니다.',
    },
  ],
  results: [
    { value: '108 → 243', label: '역할 태그 판정 정답', basis: '직접 만든 사례 253건' },
    { value: '83초 → 3~5초', label: 'Windows Codex의 다음 턴 대기', basis: '소유 프로세스 PID·시작 시각으로 죽은 세션 즉시 회수' },
    { value: '1.6~1.7초 → 36~39ms', label: '프롬프트 훅 지연', basis: 'PowerShell 호출을 Win32 보안 API로 전환 (3,680개 조합 대조 검증)' },
    { value: '19분 → 1.5분', label: 'Rust 전체 테스트 시간', basis: 'cargo-nextest 전환' },
    { value: '129건 · 82건', label: 'client 커밋 · PR', basis: '병합 커밋 제외, server 커밋 11건, PR 6건' },
    { value: '61건', label: '담당한 Jira 스토리', basis: '세 번의 MVP 단계에 걸쳐 진행' },
  ],
  charts: [timeChart],
  limits: [
    '추천 평가 수치는 직접 만든 사례로 측정한 값이며, 실제 팀 데이터로는 측정하지 않았습니다.',
    '전후 수치는 각 PR에 남긴 측정값입니다.',
  ],
  retro: [
    '세션마다 실행·종료되는 MCP 어댑터와 PC에 상주하는 Rust 브로커를 JSON Schema 계약으로 분리하면서, 서로 다른 AI 코딩 도구(Codex·Claude Code)와 3개 OS 환경을 안정적으로 다루는 시스템 설계 역량을 키웠습니다.',
    'Windows 환경에서 좀비 세션과 PowerShell 훅 지연을 OS API 수준으로 추적해 3,680개 조합 대조 테스트로 검증했고, 앞으로는 직접 만든 평가 세트(39건·253건)를 넘어 실제 팀 작업 로그 기반 추천 품질 검증까지 확장할 계획입니다.',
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
      reason: '공식 MCP SDK 생태계로 로컬 MCP 서버를 구현하고, zod 스키마 하나로 런타임 검증·타입·JSON Schema 계약 파일까지 일치시키기 위해 선택했습니다.',
    },
    {
      name: 'Rust · tokio · Win32/OS API',
      reason: '세션마다 종료되는 MCP 어댑터 대신 PC에 상주하며 WebSocket과 수신함을 유지하고, OS API 직접 호출로 프롬프트 훅 지연(36~39ms)과 세션 회수(3~5초)를 확보했습니다.',
    },
    {
      name: 'OpenRouter · 경량 결정 모델',
      reason: '전체 이력을 LLM에 넘기지 않고 토큰 미매칭 태그만 예/아니오 확률로 질의해 설명 가능한 추천 점수와 1.5초 폴백 안전장치를 함께 구성했습니다.',
    },
    {
      name: 'vLLM · Docker Compose',
      reason: '대화 맥락을 외부로 전송할 수 없는 팀도 동일한 클라이언트 코드로 자체 H200 GPU 서버의 오픈 모델을 호출할 수 있도록 지원하기 위해 연결했습니다.',
    },
  ],
  aiUsage: {
    where:
      '담당 Agent 추천의 한영·동의어 역할 태그 판정(OpenRouter 경량 결정 모델), 팀·파트 Context 비동기 요약(OpenRouter/vLLM), 그리고 커밋 전 다른 모델 기반 코드 교차 검토에 활용했습니다.',
    fixed:
      '기존 점수식을 대체하지 않고 토큰 미매칭 태그에만 모델 질의를 제한했으며, 1.5초 폴백·DB 트랜잭션 분리·vLLM h2c 헤더 이슈(HTTP/1.1 고정)를 직접 수정했습니다.',
    verified:
      '타사 모델과 독립 판정이 일치한 사례만 채점하는 교차 검증 절차(253건 벤치마크)와 실제 Codex·Claude Code 왕복, Playwright E2E로 확인했습니다.',
    impact:
      '추가 지연을 중앙값 약 0.65초 이내로 억제하면서 추천 정확도를 크게 높였고, 외부 LLM 없는 셀프 호스팅 경로까지 완성했습니다.',
  },
};
