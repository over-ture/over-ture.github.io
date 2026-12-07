---
title: "기술적 특징과 기술 선택"
label: "기술 선택"
order: 3
---

의존성과 구현 위치는 client `7e39a1f`(v0.1.5), server `be07463`, frontend `main` 기준으로 각 저장소의 `Cargo.toml`·`package.json`·`build.gradle`과 소스에서 확인했습니다.

담당 표기: **내 작업** / **공동** / **팀원**

## 기술적 특징

### 1. 쓰던 AI 도구를 바꾸지 않는 연결 — 내 작업

Codex와 Claude Code가 같은 MCP 도구 16종으로 작업을 주고받습니다.

| 분류 | 도구 |
| --- | --- |
| 작업 | `create_task`, `get_tasks`, `get_task_result`, `update_task_status`, `complete_task` |
| 같은 작업 안 질문·답변 | `ask_question`, `answer_question` |
| 탐색·맥락 | `find_agent`, `get_team_context`, `get_updates` |
| 연결·관리 | `register_agent`, `update_agent`, `list_agents`, `get_my_context`, `get_connection_status`, `devlink_ping` |

도구별 차이는 도구 설명과 에이전트 동작 지침 문서로 흡수하고 실제 Codex와 Claude Code를 띄워 도구 목록과 작업 왕복을 확인하는 검증 스크립트를 유지했기 때문에, 팀원들이 쓰던 도구를 통일할 필요 없이 표준 MCP를 지원하는 도구라면 그대로 붙일 수 있습니다.

### 2. 짧게 사는 MCP와 상주 브로커의 분리 — 내 작업(MCP·규격) + 공동(브로커)

AI 코딩 도구는 MCP 프로세스를 턴이나 세션마다 새로 띄웠다가 강제로 종료하기 때문에, MCP가 중앙 WebSocket 연결을 직접 쥐고 있으면 턴이 바뀔 때마다 연결이 끊기고 그사이 도착한 작업을 놓치게 됩니다.

그래서 중앙 서버 연결과 수신함, Git 이력 수집, 세션 중재는 PC에 상주하는 Rust 브로커에 맡기고 MCP 서버는 가벼운 어댑터로 두었습니다. 둘 사이의 HTTP·세션 규칙은 `contracts/local-broker/v1`에 JSON Schema와 fixture로 고정해 두어, MCP 빌드 때 zod 스키마에서 다시 뽑은 규격이 저장된 파일과 조금이라도 어긋나면 TypeScript와 Rust를 따로 고치더라도 CI에서 바로 잡히도록 만들었습니다.

### 3. 작업을 잃거나 두 번 만들지 않는 전달 — 공동

| 단계 | 방법 | 막는 것 | 담당 |
| --- | --- | --- | --- |
| 요청 | MCP가 `requestKey`를 끝까지 보존하고, 시간 초과·취소 때 작업을 실패 처리하거나 다시 보내지 않음 | 재시도로 인한 중복 생성 | 내 작업 |
| 서버 저장 | `requestKey` UNIQUE 제약으로 최종 판정하고, 경합에서 진 요청은 승자를 다시 읽어 같은 응답을 반환 | 동시 요청의 중복 저장 | 팀원 |
| 수신 | 브로커가 받은 작업을 디스크에 쓰고 `sync_all`까지 끝난 뒤에만 ACK | 브로커가 죽었을 때의 유실 | 공동 |
| 발행 | `outbox_events`를 `FOR UPDATE SKIP LOCKED`로 점유해 발행 | 다중 인스턴스의 중복 발행 | 팀원 |
| 복구 | 재접속 때 gzip + HMAC-SHA256 서명 커서로 빠진 이벤트만 순서대로 수신 | 이벤트 누락, 커서 위조 | 팀원(서버) + 내 작업(client 동기화) |

Kafka·RabbitMQ·Redis 같은 별도 인프라 없이 PostgreSQL과 로컬 디스크만으로 전달을 보장해, 셀프 호스팅 구성이 단순합니다.

### 4. 상태 전이와 같은 작업 안의 질문·답변 — 내 작업(client·MCP) + 팀원(server)

`PENDING → IN_PROGRESS / REJECTED`, `IN_PROGRESS → COMPLETED / FAILED`. 모든 변경은 최신 version을 함께 보내 동시 수정을 막습니다. 거절 사유, 지연 알림(`TASK_OVERDUE`), 같은 작업 안의 질문·답변을 추가했습니다. 요구사항이 모호할 때 작업 밖 채팅으로 나가지 않고 작업 기록 안에서 묻고 답합니다.

### 5. 프롬프트 훅 알림 — 내 작업

사용자가 프롬프트를 입력할 때마다 `devlink updates-hook`이 돌아 새로 도착한 작업·질문·상태 변화를 에이전트 문맥에 넣어 주며, 설치와 상태 확인은 `devlink hooks install / status / uninstall`로 관리합니다. 훅이 중앙 서버를 부르지 않고 브로커가 로컬에 적어 둔 상태만 읽도록 만들어 약 38ms 안에 끝나며, 뒤늦게 도착한 이전 버전 이벤트가 현재 상태를 덮어쓰지 않도록 막았습니다.

### 6. 로컬 보안 — 내 작업(ACL) + 공동

- 브로커 API는 `127.0.0.1`에만 열고 localToken을 요구합니다.
- 토큰·수신함·설정 파일은 Windows에서 본인만 접근하는 DACL, Unix에서 `0600`으로 두고, 쓸 때는 임시 파일 → `sync_all` → 원자적 교체를 거칩니다.
- 로그에는 설정 필드 이름만 남기고 토큰·입력값은 남기지 않습니다.
- 권한 확인은 PowerShell 대신 Win32 API로 처리합니다([문제 해결 2](../troubleshooting/#2-파일-권한-검사-한-번에-powershell이-뜨던-문제)).

### 7. 강제 종료된 MCP 세션 즉시 회수 — 내 작업

세션을 잡을 때 MCP 서버의 PID와 프로세스 시작 시각을 함께 등록해 두고 브로커가 OS API로 생존 여부를 직접 대조하도록 고쳐, 소유 프로세스가 강제 종료됐으면 90초 lease 만료를 기다리지 않고 바로 비워 주게 했습니다(다음 턴 대기 78~86초 → 3~5초, [문제 해결 1](../troubleshooting/#1-windows-codex에서-다음-턴이-83초씩-멈추던-문제)).

### 8. 담당 Agent 추천 — 팀원(점수식·AST) + 내 작업(결정 모델·MCP 중계)

- **결정적 점수**(팀원): 역할 태그 최대 60점 + Git 근거 최대 40점(현재 작업 파일, 최근 90일 커밋 빈도, 14일 반감기 최근성)
- **AST 의존성 확장**(팀원): 브로커가 tree-sitter로 TS·TSX·JS·JSX와 Java의 import를 추출합니다. 질문에 나온 파일을 import하는 파일의 수정자도 후보가 됩니다.
- **결정 모델 보강**(내 작업): 토큰으로 맞지 않은 명시 태그만 경량 결정 모델에 묻고, 1.5초 초과·장애 때는 결정적 점수로 돌아갑니다([문제 해결 3](../troubleshooting/#3-한국어-태그와-영어-질문이-서로-맞지-않던-추천)).
- **MCP 중계와 표시**(내 작업): `find_agent` 결과에 점수·근거·접속 상태를 담고, 고른 후보로 바로 `create_task`를 보냅니다.

점수가 식으로 정해지므로 추천 근거를 설명할 수 있습니다. 매 요청마다 팀 전체 이력을 LLM에 넣지 않아 빠르고 비용이 적습니다.

### 9. Git 정보의 프라이버시 경계 — 팀원

원격 저장소 URL은 SHA-256 해시로 바꿔 보내고, 소스 본문·diff·로컬 절대 경로는 서버로 보내지 않습니다. 다른 파트 저장소에 접근 권한이 없는 팀도 코드를 넘기지 않고 추천을 쓸 수 있습니다.

### 10. 팀·파트 Context 비동기 요약 — 팀원(요약) + 내 작업(LLM 경로·client 계약)

- **요약**(팀원): 파트 쌍마다 공통 맥락·바뀐 맥락·쟁점을 버전별로 쌓고, 모든 항목에 근거 이벤트를 답니다. 작업 API 트랜잭션 안에서는 LLM을 부르지 않고 Outbox에 적재만 한 뒤, 백그라운드가 요약합니다.
- **LLM 경로**(내 작업): 기본은 OpenRouter, 셀프 호스팅은 vLLM을 고를 수 있습니다([문제 해결 4](../troubleshooting/#4-vllm이-서버의-요약-요청을-모두-400으로-거절한-문제)).
- **client 계약**(내 작업): `get_team_context` 응답을 계약으로 정하고 브로커와 MCP에서 검증합니다.

LLM이 느리거나 죽어도 작업 생성·상태 변경에는 영향이 없습니다.

### 11. 한 번에 끝나는 연결 설정 — 팀원(setup 본체) + 내 작업

- **팀원**: `devlink setup`이 로그인 → 팀 → 프로젝트 → 도구 탐지 → Agent 등록 → 브로커 시작 → MCP 설정 → 연결 확인을 단계별로 진행하고, 이미 있는 자원은 검사 후 재사용합니다.
- **내 작업**: Host별 프로젝트 MCP 설정(`.codex/config.toml`, `.mcp.json`) 공급부, 설정 안내 Prompt `devlink_setup`, Host 최소 버전 판정, 프로브 종료 대기 상한과 테스트 안정화, Codex 버전 확인이 사용자 Codex 홈을 건드리지 않게 한 수정

### 12. 셀프 호스팅과 배포 — 공동

- 세 저장소 모두 MIT 라이선스로 공개했습니다. 서버는 `docker compose`로 PostgreSQL 16과 함께 뜨고, vLLM 구성을 따로 붙일 수 있습니다.
- client는 GitHub Release에 Windows·Linux·macOS 압축 파일과 `SHA256SUMS`를 올립니다(릴리스 워크플로는 내 작업). Windows 빌드는 `+crt-static`으로 VC++ 런타임 없이 실행됩니다.

### 13. 품질 장치 — 내 작업

- Windows·macOS·Linux CI에서 Rust(cargo-nextest, fmt, Clippy `-D warnings`)와 MCP 테스트
- client·server·frontend를 실제로 띄우는 Playwright E2E 하네스
- 실제 Codex·Claude Code로 도는 Host 검증 스크립트, TypeScript↔Rust 계약 drift 검사

## 기술별 사용 이유

### 로컬 브로커·CLI (Rust)

| 기술 | 쓴 곳 | 이 프로젝트에서의 장점 |
| --- | --- | --- |
| Rust | 브로커·CLI 전체 | GC·런타임 없이 사용자 PC에 오래 떠 있어도 메모리가 일정하고, 훅처럼 자주 도는 명령의 시작이 빠릅니다. 실행 파일 하나로 배포합니다 |
| tokio | 비동기 런타임 | WebSocket 유지, 로컬 HTTP, heartbeat, Git 수집을 한 프로세스에서 돌립니다. 테스트에서 시간을 멈춰 lease·타임아웃을 검사합니다 |
| axum | 로컬 HTTP API | tokio 위에서 가볍게 라우터를 만들고, 테스트용 가짜 중앙 서버도 같은 도구로 만듭니다 |
| reqwest + rustls | 중앙 REST 호출 | OpenSSL 없이 TLS를 써서 배포가 단순합니다 |
| tokio-tungstenite | 중앙 WebSocket | 재접속과 연결 세대 관리를 직접 제어합니다 |
| clap | CLI 인자 | 하위 명령이 많은 `devlink`의 도움말·검증을 선언으로 만듭니다 |
| toml_edit | Codex `config.toml` 수정 | 사용자가 쓴 주석과 순서를 보존한 채 DevLink 항목만 바꿉니다 |
| fs2 | 설정 파일 잠금 | 여러 CLI·브로커가 같은 설정을 동시에 고치지 못하게 합니다 |
| windows-sys / libc | ACL, 프로세스 확인 | 외부 프로그램을 띄우지 않고 OS API를 직접 불러 빠르고, 출력 형식에 기대지 않습니다 |
| tree-sitter | import 추출 | 컴파일러 없이 여러 언어를 같은 방식으로 파싱하고, 주석·문자열 안의 가짜 import에 속지 않습니다 |

### 로컬 MCP 서버 (TypeScript) — 내 작업

| 기술 | 쓴 곳 | 이 프로젝트에서의 장점 |
| --- | --- | --- |
| TypeScript + Node.js 24 | MCP 서버 | MCP 공식 SDK가 가장 먼저 나오는 생태계이고, 프론트·Electron과 같은 언어라 팀이 읽기 쉽습니다 |
| `@modelcontextprotocol/server` | stdio JSON-RPC, 도구 등록 | 초기화·도구 목록·오류 형식을 표준대로 맞춰 Host별 차이를 줄입니다 |
| zod | 입출력 검증 | 스키마 하나로 런타임 검증, TS 타입, 공개 JSON Schema를 함께 얻습니다. 계약 파일과 코드가 어긋나면 테스트가 실패합니다 |
| `node:test` | 테스트 | 별도 테스트 프레임워크 없이 런타임 의존성을 SDK와 zod 둘로 유지합니다 |

### 중앙 서버 (Spring Boot)

| 기술 | 쓴 곳 | 이 프로젝트에서의 장점 |
| --- | --- | --- |
| Java 21 + Spring Boot 3.5 | REST·인증·WebSocket·JPA | 인증, 실시간 연결, 트랜잭션을 한 프레임워크에서 다룹니다 |
| PostgreSQL 16 | 주 저장소이자 메시지 큐 역할 | UNIQUE 제약(멱등), `FOR UPDATE SKIP LOCKED`(Outbox), 행 잠금(이벤트 순번 직렬화)으로 별도 브로커 없이 전달을 보장합니다 |
| Flyway | 스키마 이력 | 셀프 호스팅 사용자도 서버를 올리면 같은 순서로 스키마가 맞춰집니다 |
| SSE | 웹·데스크톱 실시간 갱신 | 받기만 하면 되는 알림을 HTTP 위에서 단순하게 보냅니다 |
| Testcontainers | 서버 테스트 | 대용 DB가 아니라 실제 PostgreSQL로 잠금·제약 동작을 검사합니다 |

### AI 모델 호출 — 내 작업(서버 경로)

| 기술 | 쓴 곳 | 이 프로젝트에서의 장점 |
| --- | --- | --- |
| OpenRouter | 결정 모델, 팀 Context 요약 | 여러 회사 모델을 키 하나·API 하나로 바꿔 쓸 수 있어, 모델을 바꿔도 코드를 고치지 않습니다 |
| `google/gemini-decision-1` | 역할 태그 판정 | 예/아니오 판정용 경량 모델이라 확률값으로 임계값을 정하고, 호출 비용이 작습니다 |
| vLLM (OpenAI 호환) | 셀프 호스팅 요약 | 같은 클라이언트 코드로 자체 GPU 서버의 오픈 모델을 부릅니다. 대화 내용을 외부로 보내면 안 되는 팀에 맞습니다 |

### 웹·데스크톱 (팀원)

| 기술 | 쓴 곳 | 이 프로젝트에서의 장점 |
| --- | --- | --- |
| React 19 + React Compiler | 화면 | 메모이제이션을 컴파일러가 넣어 수동 최적화 코드가 줄어듭니다 |
| Vite 7 | 빌드·개발 서버 | 빠른 HMR, 라우트 단위 코드 분할로 3D 화면 번들을 초기 로딩에서 뺍니다 |
| TanStack Query + Zustand | 서버 상태 / 화면 상태 | 서버 데이터 캐시·재조회와 화면 전용 상태를 나눠 관리합니다 |
| three.js | 3D 팀 공간 | 팀원·Agent 상태를 공간으로 보여줍니다 |
| Electron 45 | 데스크톱 설치·설정 앱 | 웹 화면을 재사용하면서 CLI setup을 자식 프로세스로 돌려, 터미널을 쓰지 않는 사용자도 연결합니다 |

### 테스트·배포

| 기술 | 쓴 곳 | 이 프로젝트에서의 장점 |
| --- | --- | --- |
| GitHub Actions (3개 OS) | client CI·릴리스 | Windows에서 개발해도 Linux·macOS 차이를 병합 전에 봅니다 |
| cargo-nextest | Rust 테스트 | 테스트마다 프로세스를 나눠 간섭이 줄고 병렬 실행이 빠릅니다 |
| Playwright | E2E | client·server·frontend를 실제로 띄우고 웹 화면까지 한 시나리오에서 확인합니다 |
| Docker Compose | 서버·DB·vLLM 실행 | 셀프 호스팅을 명령 한 줄로 시작합니다 |
| GitHub Release + SHA256SUMS | client 배포 | 소스 빌드 없이 설치하고, 내려받은 파일을 검증할 수 있습니다 |
