---
title: "문제 해결 사례"
label: "문제 해결"
order: 2
---

## 1. Axios 인스턴스에 JWT 토큰이 붙지 않던 문제

**현상.** 로그인 후 `axios.defaults.headers.common`에 토큰을 넣었지만, `axios.create()`로 생성한 API 인스턴스의 요청에는 인증 헤더가 바로 반영되지 않았습니다.

**원인.** `axios.create()`로 만든 인스턴스는 생성 시점의 기본값을 바탕으로 동작하기 때문에 이후의 전역 설정 변경을 그대로 따라가지 않습니다.

**조치.** API 인스턴스의 요청 인터셉터에서 매 요청마다 `localStorage`에 저장된 토큰을 읽어 `Authorization` 헤더를 주입하도록 수정했습니다.

**결과.** 인터셉터 방식으로 인증 헤더 누락 문제를 해결했습니다. 다만 2026-12 재검증에서는 백엔드 API와 프론트 빌드만 다시 확인했고, 브라우저에서 이 로그인 흐름을 직접 다시 실행하지는 않았습니다.

---

## 2. dj-rest-auth 회원가입 allauth 연동 설정

**현상.** `dj-rest-auth`로 회원가입과 JWT 로그인을 붙이는 과정에서 `registration` 엔드포인트가 바로 동작하지 않았습니다.

**원인.** `dj-rest-auth`의 `registration` 기능은 `django-allauth`와 `django.contrib.sites` 프레임워크에 의존하며, 기본 설정에서는 이메일 인증을 요구합니다.

**조치.** `django.contrib.sites`, allauth 앱 3개, `AccountMiddleware`, `SITE_ID` 설정을 추가하고 이메일 없이 가입할 수 있도록 이메일 인증 설정을 비활성화했습니다.

**결과.** `/dj-rest-auth/registration/`과 `/dj-rest-auth/login/` 모두 정상적으로 JWT를 발급하고 확장 프로필을 저장하는 것을 확인했습니다. 라이브러리가 요구하는 설정 흐름을 먼저 확인하는 것이 개발 속도에 큰 영향을 준다는 점을 체감했습니다.

---

## 3. 2026-12 재검증에서 확인한 남은 과제

저장소를 새로 내려받아 재실행하면서 다음 보완점을 기록해 두었습니다.

- `requirements.txt`에 `django-allauth`가 빠져 있어 새 환경에서 바로 실행되지 않습니다 (`65.23.0` 수동 설치 후 정상 동작).
- allauth 65에서 deprecated된 `ACCOUNT_EMAIL_REQUIRED`를 `ACCOUNT_SIGNUP_FIELDS`로 교체해야 합니다.
- `SECRET_KEY`가 `settings`에 하드코딩되어 있어 환경 변수로 분리해야 합니다.
- 기본 코드의 OpenAI 기반 커버 이미지 생성(`books/utils.py`)은 사용하지 않았고, 명세대로 제공 이미지 무작위 지정만 연결했습니다.
