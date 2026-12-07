---
title: "기능별로 맡은 일"
label: "맡은 일"
order: 1
---

SSAFY 15기 1학기 페어 과제(`12-pjt`, 2026-06-12)의 커밋 이력과 2026-12 저장소 재실행 결과를 바탕으로 정리했습니다. 기본 골격과 도서 목록·상세 화면은 페어 팀원이 맡았고, 아래에는 제가 직접 구현한 API와 화면 연동 내역만 적었습니다.

## 역할 분담

| 담당 | 내용 | 커밋 |
| --- | --- | --- |
| 팀원 | 기본 코드(모델·fixture·Vue 골격), 홈·도서 목록·도서 상세 화면 (F1201~F1206) | `86ffaf5`, `1b0d1e8` |
| 본인 | 게시글 작성·조회·수정·삭제, 댓글, 좋아요, 회원가입·로그인, 화면의 Mock → 실제 API 전환 (F1206~F1209) | `e684674` (+1,087 / −101, 16파일), `56fe185` |

## 백엔드 API (Django REST Framework)

| 메서드 | 경로 | 기능 | 권한 |
| --- | --- | --- | --- |
| GET | `/books/api/threads/` | 게시글 최신순 목록 | 누구나 |
| POST | `/books/api/books/<book_pk>/threads/` | 도서에 대한 게시글 작성 | 로그인 |
| GET·PUT·DELETE | `/books/api/threads/<thread_pk>/` | 상세 조회·수정·삭제 | 수정·삭제는 작성자만 |
| POST | `/books/api/threads/<thread_pk>/like/` | 좋아요 토글, 현재 개수 반환 | 로그인 |
| POST | `/books/api/threads/<thread_pk>/comments/` | 댓글 작성 | 로그인 |
| DELETE | `/books/api/comments/<comment_pk>/` | 댓글 삭제 | 작성자만 |

- 도서·카테고리 API를 fixture JSON 직접 읽기에서 DB 조회 + Serializer 방식으로 전환했습니다. 도서 28권·카테고리 8개를 `loaddata`로 적재합니다.
- 게시글 직렬화에 `book_title`, `likes_count`, `is_liked`, 댓글 목록을 포함해 화면이 요청 한 번으로 상세 화면을 그릴 수 있도록 구성했습니다.
- 명세의 "게시글 작성 시 제공 이미지 중 하나를 커버로 지정" 요구사항을 백엔드에서 처리했습니다. 업로드 파일이 없으면 `data/images`의 PNG 12장 중 하나를 무작위로 골라 `ImageField`에 저장합니다.

## 회원가입 확장 (dj-rest-auth)

- `CustomRegisterSerializer`로 기본 계정 정보에 더해 나이, 성별, 주간 평균 독서 시간, 연간 독서량, 프로필 사진, 관심 장르(M:N)를 함께 입력받도록 확장했습니다. 저장 과정은 `transaction.atomic`으로 묶었습니다.
- `django.contrib.sites`·allauth 앱과 `AccountMiddleware`, `SITE_ID`, 이메일 인증 비활성화 설정을 추가해 `/dj-rest-auth/registration/`과 `/dj-rest-auth/login/`이 JWT를 발급하도록 구성했습니다.

## 프론트엔드 연동 (Vue 3)

- 로그인·회원가입 화면(`LoginView`, `SignupView`: 관심 장르 다중 선택 포함)을 새로 구현했습니다.
- 게시글 목록·상세·작성 화면이 `localStorage` 가짜 데이터 대신 실제 API를 사용하도록 변경했습니다. 상세 화면에서는 댓글 작성·삭제와 좋아요 토글 결과를 서버 응답으로 갱신합니다.
- 내비게이션 바에 로그인 상태를 표시하고, 라우터 가드로 비로그인 사용자의 글쓰기 진입을 차단했습니다.

## 2026-12 재검증 결과

포트폴리오 정리 과정에서 저장소를 새로 내려받아 다시 실행해 검증했습니다.

| 항목 | 결과 |
| --- | --- |
| `pip install -r requirements.txt` 후 `manage.py check` | 실패 (`django-allauth` 누락). `65.23.0` 수동 설치 후 통과 |
| migrate + fixture 적재 | 36개 객체 (도서 28권 · 카테고리 8개) |
| 회원가입 → JWT → 추가 프로필 저장 | 201, 나이·성별·독서량·관심 장르 저장 확인 |
| 게시글 작성 | 201, 커버 이미지 자동 지정 확인 |
| 좋아요 토글·댓글 작성·상세 집계 | 정상 동작 (좋아요 1, 댓글 1) |
| 비로그인 작성 / 타인 게시글 삭제 | 401 / 403 |
| 작성자 댓글·게시글 삭제 | 204 |
| 프론트 `npm ci` + `vite build` | 통과 |
