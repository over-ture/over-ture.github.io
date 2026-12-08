# AI 포트폴리오 사이트

4개 프로젝트(On:마음, 고르디, DevLink, ThRead)를 AI 역량 중심으로 묶은 포트폴리오. Astro 정적 사이트이고 GitHub Pages로 배포한다.

## 실행

```sh
npm install
npm run dev      # http://localhost:4321/
npm run build    # dist/ 에 정적 파일 생성
```

Astro는 익명 사용 통계를 수집한다. 끄려면 `npx astro telemetry disable`.

## 내용을 고치는 곳

화면 코드를 건드리지 않고 `src/data/`만 고치면 된다.

| 파일 | 내용 |
| --- | --- |
| `src/data/profile.ts` | 표지(이름·사진·슬로건·한 줄 소개), About Me(`values` 가치관 · `plan` 단기/중기/장기 · `strengths` 강점 3개), Skills(`skillLevels` · `skillLegend` · `skillEtc`), 링크, 교육·수상·자격 |
| `src/data/projects/*.ts` | 프로젝트 상세 5구역과 홈 카드에 쓰는 값 (아래 표) |
| `src/data/projects/index.ts` | 프로젝트 목록. 순서는 각 파일의 `order` |
| `src/data/charts/*.ts` | 차트 데이터. 프로젝트 파일에서 가져다 트러블슈팅 사례(`chart`)나 성과 구역(`charts`)에 붙인다 |
| `src/content/records/<프로젝트>/*.md` | 상세 기록(맡은 일, 문제 해결, 기술 선택, 수치와 출처). 마크다운 그대로 고친다. 맨 위 `title`·`label`·`order`가 제목, 탭 이름, 탭 순서다 |
| `src/styles/global.css` | 색·글꼴 토큰(맨 위 `:root`)과 전체 스타일 |
| `public/images/<프로젝트>/` | 이미지. 데이터에서는 `/images/...` 경로로 적는다 |

### 프로젝트 파일의 필드와 화면 구역

타입은 `src/data/types.ts`의 `Project`에 있다.

| 구역 | 필드 | 화면에 나오는 모습 |
| --- | --- | --- |
| 홈 카드 | `title` · `tagline` · `thumb` · `headline`(앞 2개) · `role` · `stack` | PROJECT 번호·기간 → 이름 → 대표 이미지 → 한 줄 설명 → 수치 2개 |
| 01 개요 | `hero`(없으면 `architecture.figure`) · `period` · `team` · `role` · `overview` | 대표 이미지 1장 + 배경 / 목표 / 주요 기능 |
| 02 내가 한 일 | `scopeMap` · `builds` · `aiSplit` | 담당 범위 한 줄 도식 → 기능 카드(한 일 / 왜 / 어떻게 / 산출물) → AI 활용 3칸 |
| 03 트러블슈팅 | `cases` | 문제 → 검토 과정(`options`) → 개선안 → 결과, 전후 값(`compare`), 차트(`chart`), 근거 링크(`refs`) |
| 04 성과 | `results` · `charts` · `figures` · `achievements` | 수치 카드(값 아래 `how` = 어떻게) → 차트·그림 → 대외 성과 |
| 05 회고 | `retro` · `links` | 체감한 것 / 아쉬운 점 / 다음엔 이렇게 → 저장소·상세 기록 링크 |

- 기능 카드(`builds`)의 그림 자리는 `figure`가 있으면 그림, 없으면 `groups`(묶음 도식)가 들어간다.
- `summary`는 검색·공유용 설명(meta description)이라 화면에는 나오지 않는다.
- 각 데이터 파일의 `todo` 배열은 아직 없는 자료 목록이다. 개발 서버에서만 점선 상자로 보이고 배포본에는 나오지 않는다.
- `profile.links`의 빈 값, 빈 `awards`·`certificates`는 화면에 나오지 않는다.

### 작성 규칙

- 서술형("~했습니다")으로 쓰지 않는다. 개조식·명사형으로 끝낸다("~ 구현", "~로 교체").
- 원인과 결과는 "→"로 잇는다.
- 수치는 단위와 분모를 같이 적는다. `Metric`의 `basis`에는 분모와 측정 조건을, `how`에는 그 수치를 만든 방법을 적는다.
- 메인(`profile.ts`)에는 가치관·계획·강점·역량만 쓴다. 프로젝트 이름과 수치는 상세에만 둔다.
- 한 구역은 화면 한 장에 들어오게 쓴다. 기능 카드의 "어떻게"는 2줄, 3칸 블록은 칸마다 2~3줄.

### 차트

차트는 네 가지다. `src/data/types.ts`의 타입을 따라 데이터만 적으면 그려진다.

| kind | 쓰임 | 예 |
| --- | --- | --- |
| `dumbbell` | 항목별 전후 비교 | 고르디 TPO 쿼리별 적합률 |
| `bars` | 순위 막대, 강조할 것만 색 | 고르디 이미지 모델 평가 |
| `segments` | 전체 하나를 나눈 막대 | 고르디 VLM ON/OFF 투표 |
| `meters` | 이전 값 대비 이후 값의 비율 | DevLink 대기 시간 |

- 색은 `global.css`의 `.chart` 토큰(파랑·주황·회색)만 쓴다. 색각 이상 구분과 대비를 검증한 조합이라 임의로 바꾸지 않는다.
- 모든 차트에 "표로 보기"가 붙고, 마우스나 키보드 초점으로 값을 볼 수 있다.
- 차트 데이터 파일 맨 위에 수치의 출처를 적어 둔다.

## 화면 구성

```txt
/                      표지 → 01 About Me → 02 Skills → 03 Projects → 교육·자격 → Thank You
/projects/devlink/     01 개요 → 02 내가 한 일 → 03 트러블슈팅 → 04 성과 → 05 회고
/projects/devlink/my-work/         상세 기록 (troubleshooting, tech-stack 도 같은 형태). 05 회고 맨 아래 링크로 들어간다
/projects/onmaum/
/projects/gordi/
/projects/thread/      서브 프로젝트. 같은 틀에서 사례 1개, 성과 2개
```

화면 코드는 세 곳이다. `src/pages/index.astro`(메인), `src/components/ProjectSlides.astro`(상세 5구역), `src/pages/projects/[slug]/[doc].astro`(상세 기록).

## 배포 (GitHub Pages)

1. GitHub에 저장소를 만든다. 이름을 `over-ture.github.io`로 하면 주소가 `https://over-ture.github.io/`가 된다.
2. 저장소 Settings → Pages → Source를 **GitHub Actions**로 바꾼다.
3. Settings → Secrets and variables → Actions → Variables에 `SITE_URL`(`https://over-ture.github.io`)을 넣는다. 저장소 이름이 `<계정>.github.io`가 아니면 `BASE_PATH`에 `/저장소이름`도 넣는다.
4. `main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 빌드하고 배포한다.

## 아직 없는 것

각 데이터 파일의 `todo`에 적어 둔 것을 모았다.

- 프로필: 지원 직무에 맞춘 슬로건 확정, DevLink 수상 주체·상 이름 확정 후 수상 표기
- DevLink: 회고 "다음엔 이렇게" 문안 확인, GitHub 스타 수 표기 여부
- On:마음: 회고 "다음엔 이렇게" 문안 확인, 정답 재정의 전후 그림(선택)
- 고르디: 블라인드 평가 도구 화면, 착용컷 인물 오염 전후 예시
- ThRead: 화면 캡처 2~3장(선택)
