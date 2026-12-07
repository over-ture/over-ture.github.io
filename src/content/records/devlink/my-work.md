---
title: "단계별로 맡은 일"
label: "맡은 일"
order: 1
---

Jira 스토리와 병합된 PR을 대조해 정리했습니다. PR 번호는 따로 적지 않으면 [DevLink_client](https://github.com/DevLink-labs/DevLink_client/pulls) 기준이고, `server#`는 [DevLink_server](https://github.com/DevLink-labs/DevLink_server/pulls)입니다.

## 0단계 · 설계 (10-19 ~ 10-20)

- Agent별 공통 프로토콜을 설계하고, 메시지 규약을 Host별 도구에 매핑했습니다.

## 1단계 · 1차 MVP: MCP 기반과 두 Agent 왕복 (10-26 ~ 11-06)

목표는 서로 다른 두 사용자의 Codex와 Claude Code가 작업 요청 → 수락 → 수정 → 결과 등록까지 한 바퀴 도는 것이었습니다.

| 내용 | PR |
| --- | --- |
| MCP 서버 실행 기반, 브로커 호출 연동과 세션 복구, 도구 등록 공통화와 스키마 검증 | [#3](https://github.com/DevLink-labs/DevLink_client/pull/3) |
| Agent 호출 컨텍스트, 인증·자격 파일 | [#6](https://github.com/DevLink-labs/DevLink_client/pull/6) |
| 공통 오류 응답, 시간 초과 예산 | [#7](https://github.com/DevLink-labs/DevLink_client/pull/7) |
| Codex·Claude Code 호환성 검증 | [#8](https://github.com/DevLink-labs/DevLink_client/pull/8) |
| 요청·수락·결과 등록 Agent 지침 | [#9](https://github.com/DevLink-labs/DevLink_client/pull/9) |
| 실제 중앙–MCP 인증 결정표 | [#15](https://github.com/DevLink-labs/DevLink_client/pull/15) |
| CLI 로그인 세션, 팀 생성·초대, Agent bootstrap | [#18](https://github.com/DevLink-labs/DevLink_client/pull/18), [#19](https://github.com/DevLink-labs/DevLink_client/pull/19), [#20](https://github.com/DevLink-labs/DevLink_client/pull/20) |
| 최종 중앙 계약에 맞춘 MCP DTO | [#28](https://github.com/DevLink-labs/DevLink_client/pull/28) |
| 작업 상태·결과 알림 수신 | [#29](https://github.com/DevLink-labs/DevLink_client/pull/29) |
| 실제 두 Host 왕복 통합 검증 | [#13](https://github.com/DevLink-labs/DevLink_client/pull/13), [#30](https://github.com/DevLink-labs/DevLink_client/pull/30), [#82](https://github.com/DevLink-labs/DevLink_client/pull/82), [#83](https://github.com/DevLink-labs/DevLink_client/pull/83) |
| Windows·macOS·Linux 클라이언트 CI | [#36](https://github.com/DevLink-labs/DevLink_client/pull/36) ~ [#40](https://github.com/DevLink-labs/DevLink_client/pull/40) |

**설계에서 중요했던 점**

- AI 코딩 도구가 턴이나 세션마다 MCP 프로세스를 새로 띄웠다가 종료하기 때문에, 중앙 서버 연결과 수신함은 PC에 상주하는 Rust 브로커에 두고 MCP 서버는 가벼운 어댑터로 나눴으며 세션 점유·복구 규칙은 `contracts/local-broker/v1`에 JSON Schema와 fixture로 고정했습니다.
- 재시도 과정에서 같은 작업이 두 번 만들어지지 않도록 `requestKey`를 끝까지 유지하고, 중간에 시간 초과나 취소가 발생하더라도 MCP가 임의로 중앙 작업을 실패 처리하거나 재전송하지 않도록 오류 규칙을 정했습니다.
- 팀원이 맡았던 수신함 영속화(디스크에 먼저 기록한 뒤에만 ACK 응답) 구현에도 함께 참여했습니다.

## 2단계 · 2차 MVP: 등록 간소화와 알림 자동화 (11-02 ~ 11-09)

처음 쓰는 사람도 설정 한 번으로 연결되고, 새 작업이나 질문이 오면 AI가 바로 알게 하는 것이 목표였습니다.

| 내용 | PR |
| --- | --- |
| 현재 문맥 조회 `get_my_context`, 연결 진단 `get_connection_status`, 무인자 Agent 등록과 재접속 시 소유권 복구 | [#33](https://github.com/DevLink-labs/DevLink_client/pull/33) |
| Host별 MCP 설정 공급부, 공개 계약·온보딩 문서 정합 | [#91](https://github.com/DevLink-labs/DevLink_client/pull/91), [#92](https://github.com/DevLink-labs/DevLink_client/pull/92) |
| 설정 안내 Prompt `devlink_setup` | [#93](https://github.com/DevLink-labs/DevLink_client/pull/93) |
| Agent 정보 갱신 `update_agent` | [#85](https://github.com/DevLink-labs/DevLink_client/pull/85) |
| 로컬 업데이트 조회 `get_updates`, 프롬프트 훅 알림 `devlink updates-hook` | [#42](https://github.com/DevLink-labs/DevLink_client/pull/42), [#45](https://github.com/DevLink-labs/DevLink_client/pull/45), [#46](https://github.com/DevLink-labs/DevLink_client/pull/46) |
| Host 훅 자동 설치 `devlink hooks install·status·uninstall` | [#76](https://github.com/DevLink-labs/DevLink_client/pull/76) |
| 작업 거절 `REJECTED`·거절 사유 | [#48](https://github.com/DevLink-labs/DevLink_client/pull/48) |
| Windows ACL 검사·설정을 Win32 API로 전환 | [#54](https://github.com/DevLink-labs/DevLink_client/pull/54), [#62](https://github.com/DevLink-labs/DevLink_client/pull/62) |
| `create_task` 재호출 중복 방지 | [#63](https://github.com/DevLink-labs/DevLink_client/pull/63) |
| 같은 작업 안 질문·답변 `ask_question`·`answer_question`과 알림 동기화 | [#64](https://github.com/DevLink-labs/DevLink_client/pull/64), [#67](https://github.com/DevLink-labs/DevLink_client/pull/67), [#68](https://github.com/DevLink-labs/DevLink_client/pull/68) |
| 보낸 작업 지연 알림 `TASK_OVERDUE` | [#78](https://github.com/DevLink-labs/DevLink_client/pull/78) |
| setup 테스트 불안정 수정, 프로브 종료 대기 상한 | [#71](https://github.com/DevLink-labs/DevLink_client/pull/71), [#72](https://github.com/DevLink-labs/DevLink_client/pull/72), [#73](https://github.com/DevLink-labs/DevLink_client/pull/73) |
| 릴리스 패키징, GitHub Release 워크플로 | [#74](https://github.com/DevLink-labs/DevLink_client/pull/74) |
| client·server·frontend E2E 하네스 1단계 (Playwright) | [#94](https://github.com/DevLink-labs/DevLink_client/pull/94) |

**설계에서 중요했던 점**

- 알림 훅은 사용자가 프롬프트를 입력할 때마다 실행되어 수십 ms 안에 끝나야 했기 때문에, 매번 중앙 서버를 부르지 않고 브로커가 로컬에 저장해 둔 상태만 읽도록 구성했습니다.
- 질문과 답변을 작업 밖의 별도 채팅으로 빼지 않고 같은 작업 안의 이벤트로 묶어 두어, 잠시 연결이 끊겼다가 다시 붙더라도 빠진 이벤트만 순서대로 이어받게 했습니다.
- CI를 Windows·macOS·Linux 세 환경으로 처음 띄우면서 OS별 경로·권한·Windows 8.3 짧은 경로·파일명 길이 제한 문제가 연달아 나왔고, 발견할 때마다 이슈로 기록해 정리해 나갔습니다.

## 3단계 · 3차 MVP: 담당 Agent 자동 탐색 (11-09 ~ 11-16)

에러 내용이나 파일 이름만 보고 누구의 Agent에게 물어야 할지 찾아 주는 것이 목표였습니다.

| 내용 | PR |
| --- | --- |
| 담당 Agent 탐색 `find_agent`, 서버 추천 API 중계 | [#104](https://github.com/DevLink-labs/DevLink_client/pull/104) |
| 후보 점수·근거·접속 상태 표시 | [#105](https://github.com/DevLink-labs/DevLink_client/pull/105) |
| 추천 후보로 작업 전달 연계 | [#107](https://github.com/DevLink-labs/DevLink_client/pull/107) |
| 두 Host로 수집 → 탐색 → 지정 → 전달 실측 시나리오 | [#109](https://github.com/DevLink-labs/DevLink_client/pull/109) |
| Windows Codex 좀비 세션 즉시 회수 | [#111](https://github.com/DevLink-labs/DevLink_client/pull/111) |
| 담당 파트·역할 태그 수정, 누락 응답 거부 | [#118](https://github.com/DevLink-labs/DevLink_client/pull/118), [#129](https://github.com/DevLink-labs/DevLink_client/pull/129), [#138](https://github.com/DevLink-labs/DevLink_client/pull/138) |
| MCP 자동 설정을 Host 최소 버전 이상으로 | [#122](https://github.com/DevLink-labs/DevLink_client/pull/122), [#124](https://github.com/DevLink-labs/DevLink_client/pull/124), [#130](https://github.com/DevLink-labs/DevLink_client/pull/130), [#133](https://github.com/DevLink-labs/DevLink_client/pull/133) |
| cargo-nextest 전환, E2E 병렬 실행 | [#121](https://github.com/DevLink-labs/DevLink_client/pull/121) |
| 팀 Context 조회 `get_team_context` 응답 계약 | [#139](https://github.com/DevLink-labs/DevLink_client/pull/139) |
| `get_my_context`에 담당 파트·역할 추가 | [#149](https://github.com/DevLink-labs/DevLink_client/pull/149) |
| 0.1.3 릴리스 | [#153](https://github.com/DevLink-labs/DevLink_client/pull/153) |
| Git 근거 추천 E2E 시나리오 | [#157](https://github.com/DevLink-labs/DevLink_client/pull/157) |
| Codex 버전 확인이 사용자 Codex 홈에 파일을 남기지 않게 | [#158](https://github.com/DevLink-labs/DevLink_client/pull/158) |
| [서버] 역할 매칭에 결정 모델 보강, OpenRouter Decisions API | [server#98](https://github.com/DevLink-labs/DevLink_server/pull/98), client [#154](https://github.com/DevLink-labs/DevLink_client/pull/154) |
| [서버] 팀·파트 Context 추론을 OpenRouter로 통일 | [server#100](https://github.com/DevLink-labs/DevLink_server/pull/100), [server#105](https://github.com/DevLink-labs/DevLink_server/pull/105) |
| [서버] 셀프 호스팅 vLLM으로 팀·파트 Context 요약 | [server#101](https://github.com/DevLink-labs/DevLink_server/pull/101) |
| [서버] 결정 모델 도입 전후 벤치마크 | [server#110](https://github.com/DevLink-labs/DevLink_server/pull/110) |

**설계에서 중요했던 점**

- 중앙 서버가 담당 파트나 역할 태그를 응답에서 빠뜨렸는데도 클라이언트가 로컬 기본값으로 채워 성공 처리하던 문제를 발견해, 생성·재사용·목록 조회 경로까지 모두 확인하여 누락된 응답을 거절하도록 고쳤습니다(Issue [#119](https://github.com/DevLink-labs/DevLink_client/issues/119), [#127](https://github.com/DevLink-labs/DevLink_client/issues/127)).
- 서버 추천 보강은 기존 점수 계산식과 응답 형식을 건드리지 않고 미매칭 태그에만 경량 결정 모델을 덧붙이는 방식으로 풀어 브로커나 MCP 코드를 따로 고칠 필요가 없었습니다.

## 4단계 · 최종 발표 (11-17 ~ 11-18)

- 발표 자료 디자인 정리, 발표 시나리오·대본 작성, 리허설을 진행했습니다.
- Remotion으로 90초 소개 영상을 제작했습니다.

## 다른 팀원 담당 작업에 한 기여

- 브로커 자격 검증 의존성 ([#12](https://github.com/DevLink-labs/DevLink_client/pull/12)), 작업 공식 생성 경로·거절 상태 ([#26](https://github.com/DevLink-labs/DevLink_client/pull/26)), 수신함 저장 후 ACK ([#23](https://github.com/DevLink-labs/DevLink_client/pull/23))
- CI 경고·테스트 fixture 정리 ([#57](https://github.com/DevLink-labs/DevLink_client/pull/57), [#58](https://github.com/DevLink-labs/DevLink_client/pull/58), [#60](https://github.com/DevLink-labs/DevLink_client/pull/60))
- 서버 작업 생성 사전 검사 ([server#29](https://github.com/DevLink-labs/DevLink_server/pull/29))

## 규모 (기여 내역)

| 영역 | 담당 정도 | 근거 |
| --- | --- | --- |
| `packages/mcp-server` (TS) | 거의 전부 | 추가 약 13,100줄 |
| `rust/crates/devlink-broker` | 공동 | 본인 추가 약 21,400줄 |
| `rust/crates/devlink-cli` | 일부 | 본인 추가 약 4,200줄 (setup 본체는 팀원) |
| `contracts/local-broker`, `e2e/` | 거의 전부 | 계약 약 2,300줄, E2E 약 2,400줄 |
| `.github/workflows` | 전부 | CI, 릴리스 |
| `DevLink_server` | 3차 일부 | +3,895 / −425줄 |

- client 커밋 129건(병합 커밋 제외)·PR 82건, server 커밋 11건·PR 6건입니다.
- Jira 스토리 61건을 담당했습니다.
- 줄 수는 `git log --numstat`의 추가 줄 합계로 문서·테스트와 리팩터링 분량이 함께 잡혀 있어, 순수 코드량보다는 작업 규모를 가늠하는 참고치로만 적어 두었습니다.
