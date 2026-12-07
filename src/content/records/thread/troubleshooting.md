---
title: "문제 해결 사례"
label: "문제 해결"
order: 2
---

## 1. Axios 인스턴스에 JWT 토큰이 붙지 않던 문제

**현상**
로그인 직후 `axios.defaults.headers.common`에 토큰을 넣어 두었지만, `axios.create()`로 따로 만들어 둔 API 인스턴스의 요청에는 인증 정보가 실리지 않았습니다.

**원인과 조치**
확인해 보니 `axios.create()`로 생성한 인스턴스는 만들어질 당시의 기본값만 들고 있어 이후에 바뀐 전역 설정을 따라가지 않는 구조였기 때문에, 해당 인스턴스의 요청 인터셉터에서 매 요청마다 `localStorage`의 토큰을 읽어 `Authorization` 헤더를 직접 넣어 주도록 고쳤습니다.

**결과**
인터셉터를 거치는 모든 API 요청에 JWT 인증 헤더가 빠짐없이 실리는 것을 확인했습니다. 참고로 2026-12 저장소 재검증 때는 백엔드 API 호출과 프론트엔드 빌드까지 다시 돌려 확인했고, 브라우저 화면 클릭 흐름은 별도로 재실행하지 않았습니다.

---

## 2. dj-rest-auth 회원가입 allauth 연동 설정

**현상**
`dj-rest-auth`로 회원가입과 JWT 로그인을 붙였을 때 `registration` 엔드포인트가 바로 동작하지 않았습니다.

**원인과 조치**
`dj-rest-auth`의 회원가입 기능이 내부적으로 `django-allauth`와 `django.contrib.sites` 프레임워크에 의존하고 기본값으로 이메일 인증까지 요구하고 있었기 때문에, `sites`와 allauth 관련 앱 3개·`AccountMiddleware`·`SITE_ID` 설정을 추가하고 별도 메일 서버 없이 가입할 수 있도록 이메일 인증 옵션을 껐습니다.

**결과**
`/dj-rest-auth/registration/`과 `/dj-rest-auth/login/` 모두 정상적으로 JWT를 발급하고 추가 독서 프로필까지 저장하는 것을 확인했으며, 외부 인증 라이브러리를 붙일 때는 요구하는 의존 설정 흐름부터 먼저 짚어 보는 것이 훨씬 빠르다는 점을 배웠습니다.

---

## 3. 2026-12 재검증에서 확인한 남은 과제

저장소를 새로 내려받아 재실행하면서 다음 보완점을 기록해 두었습니다.

- `requirements.txt`에 `django-allauth`가 빠져 있어 새 환경에서 바로 실행되지 않습니다 (`65.23.0` 수동 설치 후 정상 동작).
- allauth 65에서 deprecated된 `ACCOUNT_EMAIL_REQUIRED`를 `ACCOUNT_SIGNUP_FIELDS`로 교체해야 합니다.
- `SECRET_KEY`가 `settings`에 하드코딩되어 있어 환경 변수로 분리해야 합니다.
- 기본 코드의 OpenAI 기반 커버 이미지 생성(`books/utils.py`)은 사용하지 않았고, 명세대로 제공 이미지 무작위 지정만 연결했습니다.
