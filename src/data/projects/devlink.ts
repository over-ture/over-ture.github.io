import type { Project } from '../types';
import { recommendChart, timeChart } from '../charts/devlink';

export const devlink: Project = {
  slug: 'devlink',
  order: 3,
  featured: true,
  title: 'DevLink',
  tagline: 'AI 코딩 도구의 Agent끼리 일을 주고받게 하는 협업 도구',
  summary:
    '각자 쓰는 AI 코딩 도구(Codex, Claude Code)를 MCP로 팀 서버에 연결해, 개발자의 AI Agent끼리 작업을 요청하고 질문·답변을 주고받게 한다. 팀장과 최종 발표를 맡았고 client의 AI/MCP 파트를 구현했다.',
  period: '2026-10-19 ~ 11-18',
  course: 'SSAFY 15기 자율 프로젝트 (오픈소스, MIT)',
  team: '6인',
  role: '팀장 · 최종 발표자 · client AI/MCP 파트',
  scope: [
    '로컬 MCP 서버 (TypeScript)',
    'Rust 로컬 브로커 연동',
    '담당 Agent 추천 연동',
    '서버의 추천 결정 모델과 LLM 호출 경로',
    'CI·릴리스·E2E',
  ],
  boundary: '웹·데스크톱 화면, 추천 점수식과 AST 분석, 연결 설정 본체는 팀원이 만들었다. Rust 브로커는 공동 작업이다.',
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
      basis: '죽은 MCP 세션 즉시 회수. PR에 남긴 측정값',
    },
  ],
  problem: [
    '팀원마다 쓰는 AI 코딩 도구가 다르다. 다른 파트에 물어볼 일이 생기면 사람이 자기 AI의 분석 결과를 복사해 메신저로 보내고, 받은 사람은 그걸 다시 자기 AI에 붙여 넣는다. 이 과정에서 재현 조건과 대화 맥락이 빠진다.',
    'DevLink는 도구를 통일하지 않고, 각자의 AI가 표준 프로토콜(MCP)로 팀 서버에 연결되게 한다. Agent는 다른 사람의 Agent에게 작업을 보내고, 같은 작업 안에서 질문하고 답을 받는다.',
  ],
  question:
    '서로 다른 AI 코딩 도구의 Agent가 맥락을 잃지 않고 일을 주고받으려면 어떤 도구와 계약이 필요한가.',
  architecture: {
    figure: {
      src: '/images/devlink/architecture.webp',
      alt: 'DevLink 전체 구조도',
      caption: '전체 구조 (본선 발표 자료). 사용자 PC의 AI 에이전트가 MCP 서버와 로컬 실행 프로그램을 거쳐 중앙 서버에 연결된다.',
    },
    diagram: [
      'AI Host (Codex / Claude Code)',
      '   │  MCP stdio (JSON-RPC)',
      '로컬 MCP 서버 ─ TypeScript, Node 24               ← 내가 대부분 작성 (MCP 도구 16종)',
      '   │  127.0.0.1 HTTP + localToken',
      '로컬 브로커·CLI ─ Rust 단일 실행 파일              ← 팀원과 공동',
      '   │  REST + WebSocket',
      '중앙 서버 ─ Spring Boot 3.5, Java 21, PostgreSQL 16  ← 추천 결정 모델·LLM 호출 경로 구현',
      '   │  SSE',
      '웹·데스크톱 ─ React 19, Vite 7, Electron 45         (팀원)',
    ].join('\n'),
    note: 'AI Host는 MCP 프로세스를 턴이나 세션마다 띄웠다가 종료한다. 그래서 중앙 연결과 수신함은 상주하는 Rust 브로커가 맡고, MCP 서버는 얇은 어댑터로 두었다.',
  },
  builds: [
    {
      title: 'MCP 서버와 Agent 지침',
      what: '작업 생명주기, 같은 작업 안 질문·답변, 담당 Agent 탐색, 연결 진단 등 MCP 도구 16종을 만들었다. 요청·수락·결과 등록 절차를 Agent 지침으로 정리하고 실제 Codex와 Claude Code로 왕복을 검증했다.',
      why: '도구 입출력을 zod 스키마 하나로 검증하고 그 스키마에서 공개 계약 파일을 만든다. MCP와 브로커 사이 규칙은 JSON Schema 계약으로 고정해, 한쪽만 바뀌면 CI에서 실패한다.',
      tech: ['TypeScript', 'Node 24', 'MCP stdio', 'zod'],
    },
    {
      title: '담당 Agent 추천과 결정 모델',
      what: '에러 내용이나 파일 이름으로 누구의 Agent에게 물을지 찾는 find_agent 도구와 후보 점수·근거 표시를 만들고, 서버에는 경량 결정 모델 보강을 넣었다.',
      why: 'LLM에 팀 전체 이력을 넣어 추천을 맡기지 않았다. 점수식은 그대로 두고 토큰으로 맞지 않은 명시 태그만 모델에 예/아니오로 묻는다. 1.5초를 넘기거나 오류가 나면 토큰 일치만으로 계산한다.',
      tech: ['Spring Boot', 'OpenRouter Decisions API'],
      figure: {
        src: '/images/devlink/find-agent-flow.webp',
        alt: '질문에서 추천 근거를 거쳐 추천 후보로 이어지는 흐름',
        caption: '담당 Agent 추천 흐름 (본선 발표 자료). 역할 일치도와 관련 파일·작업 이력을 근거로 후보를 낸다.',
      },
    },
    {
      title: 'LLM 호출 경로와 셀프 호스팅',
      what: '서버의 모델 호출을 OpenRouter로 통일하고, 팀·파트 Context 요약을 셀프 호스팅 vLLM으로도 돌릴 수 있는 경로를 추가했다. 팀 GPU 서버(H200)에 vLLM을 띄워 오픈 모델을 측정했다.',
      why: '대화 내용을 외부로 보내면 안 되는 팀도 같은 클라이언트 코드로 자체 GPU 서버의 모델을 쓸 수 있다.',
      tech: ['Spring Boot', 'OpenRouter', 'vLLM (OpenAI 호환)', 'Docker Compose'],
      figure: {
        src: '/images/devlink/self-hosting.webp',
        alt: 'LLM 없이, 자체 LLM, 외부 LLM 세 가지 구성',
        caption: 'LLM 사용 방식 세 가지 (본선 발표 자료). 구조 기반 요약과 자체 vLLM 서버는 데이터를 외부로 보내지 않는다.',
      },
    },
  ],
  cases: [
    {
      title: '한국어 태그와 영어 질문이 서로 맞지 않던 추천',
      symptom:
        '담당 Agent 추천은 역할 태그가 질문에 그대로 나올 때만 일치로 봤다. "로그인" 태그를 가진 Agent는 "login 오류"나 "sign-in"이 들어간 질문을 받지 못했다.',
      cause:
        '일치 판정이 토큰 비교뿐이어서 한영 표기와 동의어를 잇지 못했다.',
      action:
        '점수식은 그대로 두고, 토큰으로 맞지 않은 명시 태그만 경량 결정 모델에 예/아니오 확률로 묻게 했다. 1.5초를 넘기거나 오류가 나면 토큰 일치만으로 계산한다. 외부 호출 동안 DB 연결을 잡지 않도록 모델 호출을 트랜잭션 밖으로 뺐다.',
      result:
        '확장 벤치마크 253건에서 정답이 108에서 243으로 늘었고, 추가 지연은 중앙값 약 0.65초였다. 사례는 다른 회사 모델의 독립 판정과 일치한 것만 채점에 썼고, 늘어난 부작용(틀린 일치 1건, 담당 외 동시 추천 7건)도 기록했다.',
      compare: {
        label: '담당 Agent 추천 정답',
        before: '19 / 39',
        after: '39 / 39',
        beforeLabel: '도입 전',
        afterLabel: '도입 후',
        basis: '직접 만든 한영·동의어 평가 세트. 실제 팀 데이터로는 재지 않았다',
      },
      chart: recommendChart,
    },
    {
      title: 'vLLM이 서버의 요약 요청을 모두 400으로 거절했다',
      symptom:
        '팀 GPU 서버(H200)에 vLLM을 띄우고 Spring 서버에서 요청을 보내자 전부 HTTP 400(Field required)이 돌아왔다. 같은 본문을 curl이나 Python으로 보내면 200이었다.',
      cause:
        'JDK 내장 HTTP 서버로 실제 요청을 받아 보니 Upgrade: h2c 헤더가 붙어 있었다. java.net.http.HttpClient는 평문 주소에 HTTP/2 업그레이드를 시도하고, vLLM의 HTTP 서버(uvicorn)는 업그레이드 요청의 본문을 앱에 넘기지 않았다.',
      action:
        '추론 클라이언트를 HTTP/1.1로 고정하고, 헤더에 h2c 업그레이드가 없는지 확인하는 테스트를 넣었다.',
      result:
        '원인을 헤더 수준에서 특정해 설정 변경과 회귀 테스트로 막았다. OpenRouter(https)는 업그레이드 헤더를 쓰지 않아 영향이 없다는 것도 확인했다.',
    },
  ],
  results: [
    { value: '108 → 243', label: '역할 태그 판정 정답', basis: '직접 만든 사례 253건' },
    { value: '83초 → 3~5초', label: 'Windows Codex의 다음 턴 대기', basis: '소유 프로세스 PID·시작 시각으로 죽은 세션 즉시 회수' },
    { value: '1.6~1.7초 → 36~39ms', label: '프롬프트 훅 지연', basis: 'PowerShell 호출을 Win32 보안 API로 전환' },
    { value: '19분 → 1.5분', label: 'Rust 전체 테스트 시간', basis: 'cargo-nextest 전환' },
    { value: '129건 · 82건', label: 'client 커밋 · PR', basis: '병합 커밋 제외. server 커밋 11건, PR 6건' },
    { value: '61건', label: '담당한 Jira 스토리', basis: '세 번의 MVP 단계에 걸쳐' },
  ],
  charts: [timeChart],
  limits: [
    '추천 평가 수치는 직접 만든 사례로 잰 값이다. 실제 팀 데이터로는 재지 않았다.',
    '전후 수치는 각 PR에 남긴 측정값이다.',
  ],
  links: [
    { label: 'DevLink_client', href: 'https://github.com/DevLink-labs/DevLink_client', access: 'public' },
    { label: 'DevLink_server', href: 'https://github.com/DevLink-labs/DevLink_server', access: 'public' },
    { label: 'DevLink_frontend', href: 'https://github.com/DevLink-labs/DevLink_frontend', access: 'public' },
  ],
  todo: [
    '회고 문안',
    'Gemma 4 12B 요약 파인튜닝을 실을지 결정 (2026-11-26 기준 정답 데이터 구축 단계, 학습 전)',
  ],
};
