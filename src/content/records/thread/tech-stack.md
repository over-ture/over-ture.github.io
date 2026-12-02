---
title: "기술 스택과 설계 선택"
label: "기술 선택"
order: 3
---

## 백엔드 (Django · DRF)

| 기술 | 사용한 곳 | 선택·설계 이유 |
| --- | --- | --- |
| Django 5.2 + DRF | 도서·게시글·댓글·좋아요 REST API 6종 | 하루 과제 일정 안에서 모델·직렬화·권한 검사를 빠르게 구현하기 위해 사용했습니다. |
| dj-rest-auth + allauth | 회원가입 확장 · 로그인 엔드포인트 | `CustomRegisterSerializer`로 독서 성향 필드를 확장하고 `transaction.atomic`으로 계정과 프로필 저장을 묶었습니다. |
| SimpleJWT | API 인증 토큰 발급 | 세션 대신 stateless JWT를 발급해 분리된 Vue 프론트엔드(:5173)와 CORS 환경에서 연동했습니다. |
| SQLite + `loaddata` | 도서 28권·카테고리 8개 적재 | 별도 DB 서버 없이 fixture 데이터를 DB로 적재하고 Serializer 조회로 전환했습니다. |

## 프론트엔드 (Vue 3)

| 기술 | 사용한 곳 | 선택·설계 이유 |
| --- | --- | --- |
| Vue 3 + Vite | 로그인·회원가입·게시글 목록/상세/작성 화면 | 팀원 기본 골격과 동일한 SPA 환경 위에서 `localStorage` Mock 데이터를 실제 API 호출로 전환했습니다. |
| Pinia | `auth` 스토어 | 로그인 후 JWT와 사용자 정보를 전역 상태로 관리해 내비게이션 바와 상세 화면에 반영했습니다. |
| Axios + 요청 인터셉터 | API 클라이언트 인증 헤더 주입 | `axios.create()` 인스턴스에서도 매 요청 시 `localStorage`의 최신 토큰을 읽어 `Authorization: Bearer`를 넣도록 구성했습니다. |
| Vue Router (`beforeEach`) | 글쓰기 경로 접근 제어 | 비로그인 사용자가 글쓰기 페이지로 진입할 때 라우터 가드로 먼저 차단했습니다. |
