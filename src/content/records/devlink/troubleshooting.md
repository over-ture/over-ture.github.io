---
title: "문제 해결 사례"
label: "문제 해결"
order: 2
---

모두 제가 원인을 확인하고 고친 사례입니다. 수치는 각 PR에 남긴 측정값이며 측정 조건도 함께 적었습니다.

## 1. Windows Codex에서 다음 턴이 83초씩 멈추던 문제

Issue [#108](https://github.com/DevLink-labs/DevLink_client/issues/108) → PR [#111](https://github.com/DevLink-labs/DevLink_client/pull/111)

**현상**

`codex exec` 턴이 끝난 뒤 같은 Agent로 다음 턴을 시작하면 `SESSION_CONFLICT`가 나고, 세션 lease 90초가 끝날 때까지 바인딩되지 않았습니다. 실제 Host로 재면 78~86초를 기다렸습니다. Claude Code에서는 이 문제가 없었습니다.

**원인 확인**

두 Host가 MCP 프로세스를 어떻게 끝내는지 보려고 stdin 종료, 시그널, `exit` 이벤트를 파일에 남기는 probe MCP 서버를 따로 만들어 두 Host에 붙였습니다.

- Claude Code는 턴이 끝나면 stdin을 닫습니다. 기록이 `stdin.end` → `exit(0)` 순서로 남았고, DevLink MCP도 이 시점에 세션을 정상 해제했습니다.
- Codex는 probe 프로세스가 사라졌는데 stdin 종료도, 시그널도, `exit` 핸들러도 기록되지 않았습니다. 자식 프로세스를 강제 종료한 것이었습니다. MCP에는 세션을 해제할 기회가 없었습니다.

MCP 쪽에서 종료를 잡는 방식으로는 고칠 수 없었습니다. 세션 상태를 쥔 브로커가 MCP의 생존을 직접 확인해야 했습니다.

**해결**

- MCP가 세션을 claim할 때 자기 PID를 보냅니다.
- 브로커는 그 PID와 **프로세스 시작 시각**을 세션에 기록하고, 1초 주기 정리에서 소유 프로세스가 끝났거나 PID가 다른 프로세스에 재사용됐으면 lease와 상관없이 세션을 끝냅니다.
  - Windows: `OpenProcess`, `GetProcessTimes`, `GetExitCodeProcess`
  - Unix: `kill(pid, 0)`, Linux는 `/proc/<pid>/stat`의 상태와 시작 시각까지 확인
- 시작 시각을 함께 보기 때문에 PID 재사용에 속지 않습니다. 권한 문제로 상태를 못 읽으면 판단하지 않고 기존 lease 규칙을 따릅니다. 살아 있는 세션을 잘못 끊지 않기 위해서입니다.
- 구버전 브로커가 새 필드를 모르면 400을 줍니다. 이때는 필드를 빼고 한 번만 다시 claim하게 해 하위 호환을 지켰습니다.

**결과**

| 직전 Host 턴 | 수정 전 | 수정 후 |
| --- | --- | --- |
| Codex `exec` | 78~86초 | 3~5초 |
| Claude Code `-p` | 3~4초 | 4~5초 |

실제 두 Host로 도는 통합 검증 시나리오 전체 시간도 4.3분에서 1.8분으로 줄었습니다. 세션 lease 90초는 그대로 두었기 때문에, 소유 프로세스를 확인할 수 없는 환경에서는 기존 동작이 유지됩니다.

## 2. 파일 권한 검사 한 번에 PowerShell이 뜨던 문제

Issue [#53](https://github.com/DevLink-labs/DevLink_client/issues/53) → PR [#54](https://github.com/DevLink-labs/DevLink_client/pull/54), [#62](https://github.com/DevLink-labs/DevLink_client/pull/62)

**현상**

토큰·수신함·설정 파일은 본인만 읽을 수 있어야 해서 브로커와 CLI가 수시로 권한을 확인합니다. Windows에서는 이 확인 한 번마다 `powershell.exe`, 권한 설정 한 번마다 `icacls.exe`, 사용자 SID 조회에 `whoami`를 띄우고 있었습니다. 프롬프트마다 실행되는 알림 훅이 1.6초를 넘겼고, Rust 테스트도 매우 느렸습니다.

**해결**

- 새 모듈 `win_acl.rs`에서 Win32 보안 API를 직접 호출합니다. `GetNamedSecurityInfoW`로 소유자와 ACE를 읽고, `SetNamedSecurityInfoW`로 현재 사용자만 접근하는 보호 DACL을 쓰며, 현재 사용자는 프로세스 토큰에서 얻습니다.
- 판정 정책은 바꾸지 않고 기존 PowerShell 함수를 Rust로 그대로 옮겼습니다. 소유자 정책, 신뢰 주체 목록, 쓰기 권한 마스크, 상속 예외 규칙이 여기에 들어갑니다. `.NET`이 ACL을 정규화하면서 버리는 ACE까지 똑같이 건너뛰게 했습니다.

**동작이 같다는 검증**

기존 PowerShell 구현을 기준으로 남겨 두고, **소유자 5종 × DACL 23종 × 모드 32종 = 3,680개 조합**에서 두 구현의 판정이 모두 같은지 대조하는 테스트를 만들었습니다. 모든 조합이 한 가지 판정만 내면 대조가 의미 없으므로, 허용·거부 판정이 모두 나오는지도 함께 확인했습니다.

**결과** (같은 PC에서 수정 전후 비교)

| 측정 | 수정 전 | 수정 후 |
| --- | --- | --- |
| `updates-hook` 실행 5회 | 1,629~1,698ms | 36~39ms |
| MCP 프로젝트 설정 통합 테스트 | 92.58초 | 2.26초 |
| Rust 전체 테스트 | 약 1,133초 (바이너리별 합계) | 89~92초 |

## 3. 한국어 태그와 영어 질문이 서로 맞지 않던 추천

PR [server#98](https://github.com/DevLink-labs/DevLink_server/pull/98), [server#110](https://github.com/DevLink-labs/DevLink_server/pull/110)

**현상**

담당 Agent 추천은 역할 태그가 질문에 그대로 나올 때만 일치로 봤습니다. `로그인` 태그를 가진 Agent는 `login 오류`나 `sign-in`이 들어간 질문을 받지 못했습니다.

**설계**

- LLM에 팀 전체 이력을 넣어 추천을 맡기지 않았습니다. 점수식은 그대로 두고, **토큰으로 맞지 않은 명시 태그만** 경량 결정 모델(`google/gemini-decision-1`, OpenRouter Decisions API)에 예/아니오 확률로 묻습니다.
- 모델은 일치를 추가만 하고, Agent당 한 태그 점수까지만 더합니다. 점수식, 응답 형식, 오류 코드는 그대로라서 브로커와 MCP는 고치지 않아도 됐습니다.
- 1.5초를 넘기거나 오류가 나면 토큰 일치만으로 계산합니다. 이때 결과는 기능을 끈 경우와 같습니다. 기본값은 꺼짐입니다.
- 외부 호출 동안 DB 연결을 잡지 않도록 `@Transactional`을 읽기 전용 `TransactionTemplate`로 바꿔 모델 호출을 트랜잭션 밖으로 뺐습니다.

**측정** (모두 직접 만든 사례로 잰 값이고, 실제 팀 데이터로는 재지 않았습니다)

| 평가 | 도입 전 | 도입 후 |
| --- | --- | --- |
| 첫 평가 세트 39건 | 19/39 | 39/39 |
| 확장 벤치마크: 태그 판정 253건 정답 | 108 | 243 |
| 확장 벤치마크: 담당이 있는 질문 35건 중 담당을 찾음 | 8 | 35 |
| 추천 1회 추가 지연 | 없음 | 중앙값 약 0.65초 |
| 추천 1회 모델 비용 | 없음 | 약 0.0003달러 |

벤치마크 사례는 제가 AI로 만든 것이라 편향이 생길 수 있었습니다. 그래서 다른 회사 모델에게 정답을 가린 채 독립 판정을 받고, 두 판정이 같은 사례만 채점에 썼습니다. 임계값은 이 세트에서 더 잘 나온 값이 있어도 바꾸지 않았습니다. 같은 세트로 값을 고르면 그 세트에만 맞춘 값이 되기 때문입니다. 늘어난 부작용(틀린 일치 1건, 담당 외 Agent 동시 추천 7건)도 문서에 그대로 남겼습니다.

## 4. vLLM이 서버의 요약 요청을 모두 400으로 거절한 문제

Issue [server#103](https://github.com/DevLink-labs/DevLink_server/issues/103) → PR [server#101](https://github.com/DevLink-labs/DevLink_server/pull/101)

**현상**

외부 API를 쓸 수 없는 팀을 위해 팀 Context 요약을 셀프 호스팅 vLLM으로도 돌릴 수 있게 하던 중이었습니다. 팀 GPU 서버(H200)에 vLLM을 띄우고 서버에서 요청을 보내자 전부 HTTP 400(`Field required`)이 돌아왔습니다. 같은 본문을 curl이나 Python으로 보내면 200이었습니다.

**원인 확인**

- 같은 시각 vLLM 로그에 `Unsupported upgrade request.`가 남아 있었습니다.
- 서버 클라이언트가 실제로 보내는 헤더를 보려고 JDK 내장 HTTP 서버로 요청을 받아 봤습니다. `Upgrade: h2c`와 `HTTP2-Settings`가 붙어 있었습니다.
- `java.net.http.HttpClient`는 버전을 지정하지 않으면 HTTP/2를 우선합니다. 평문 `http://` 주소에는 HTTP/1.1 요청에 h2c 업그레이드 헤더를 붙입니다. vLLM의 HTTP 서버(uvicorn)는 업그레이드 요청의 본문을 앱에 넘기지 않아, 앱은 빈 본문을 검증 오류로 거절합니다.

**해결**

추론 클라이언트를 HTTP/1.1로 고정하고, 헤더에 h2c 업그레이드가 없는지 확인하는 테스트를 넣었습니다. OpenRouter(https)는 업그레이드 헤더를 쓰지 않아 영향이 없다는 것도 확인했습니다.

## 5. 3개 OS CI를 처음 띄우며 나온 플랫폼 차이

PR [#36](https://github.com/DevLink-labs/DevLink_client/pull/36) ~ [#40](https://github.com/DevLink-labs/DevLink_client/pull/40), [#121](https://github.com/DevLink-labs/DevLink_client/pull/121)

DevLink client는 사용자 PC에서 도는 프로그램이라 Windows·macOS·Linux를 모두 지원해야 합니다. client CI를 세 OS로 처음 구성하자 로컬에서는 보이지 않던 실패가 연달아 나왔습니다. 하나씩 GitHub Issue로 남기고 고쳤습니다.

| 문제 | Issue |
| --- | --- |
| Linux·macOS Clippy에서 Windows 전용 인자·import가 미사용 경고 | [#56](https://github.com/DevLink-labs/DevLink_client/issues/56) |
| 긴 프로젝트 이름 테스트가 Unix 파일시스템 이름 길이 제한을 넘음 | [#59](https://github.com/DevLink-labs/DevLink_client/issues/59) |
| Windows runner에서 ACL 회귀 테스트의 SDDL 문자열 단언 실패 | [#61](https://github.com/DevLink-labs/DevLink_client/issues/61) |
| Windows CI의 8.3 짧은 TEMP 경로에서 hooks 단위 테스트 7개 실패 | [#81](https://github.com/DevLink-labs/DevLink_client/issues/81) |
| macOS CI의 임시 경로가 심볼릭 링크라 테스트가 실패 | PR [#40](https://github.com/DevLink-labs/DevLink_client/pull/40) |

이후 테스트 시간을 줄이려고 Rust 테스트를 cargo-nextest로 바꾸고 E2E를 워커 3개로 병렬 실행했습니다([#121](https://github.com/DevLink-labs/DevLink_client/pull/121)). GitHub 러너의 Rust 테스트 단계(빌드 포함) 시간은 다음과 같습니다.

| OS | 직렬 `cargo test` | nextest |
| --- | --- | --- |
| Ubuntu | 3.4~4.5분 | 1.6~1.9분 |
| macOS | 8.2~9.7분 | 5.1~6.0분 |
| Windows | 6.2~7.3분 | 3.8~4.6분 |

로컬 Windows에서 E2E 5개 시나리오는 2.6분에서 1.4분으로 줄었습니다.

## 6. 서버가 보내지 않은 값을 기본값으로 읽고 성공 처리한 문제

Issue [#119](https://github.com/DevLink-labs/DevLink_client/issues/119), [#127](https://github.com/DevLink-labs/DevLink_client/issues/127) → PR [#129](https://github.com/DevLink-labs/DevLink_client/pull/129), [#138](https://github.com/DevLink-labs/DevLink_client/pull/138)

Agent의 담당 파트·역할 태그를 바꾸는 기능을 만들다가 찾았습니다. 클라이언트의 `Agent` 타입은 역직렬화할 때 `part`·`roles`가 빠져 있으면 기본값 `OTHER`·`[]`를 채웠습니다. 그래서 중앙이 필드를 무시하고 응답에서 뺐는데도, "파트를 OTHER로, 태그를 비우기" 요청이 `updated: true`로 성공 처리됐습니다. 실제 중앙에는 예전 값이 그대로였고, 로컬 프로필에만 빈 값이 기록됐습니다. 테스트 fixture로 이 상황을 재현해 확인했습니다.

필드가 응답에 실제로 있었는지와 로컬 기본값을 구분하게 바꿨습니다. 명시적인 변경 요청은 응답에서 값이 확인될 때만 성공으로 봅니다. 처음 찾은 수정 경로만 고치지 않고, 같은 응답을 읽는 Agent 생성·등록 확인, 재사용 확인, 재캐시, 목록 경로까지 찾아 같은 규칙을 적용했습니다.
