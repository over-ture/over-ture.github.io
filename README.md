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
| `src/data/profile.ts` | 이름, 슬로건, 한 줄 소개, 링크, 교육·수상·자격, 홈 상단 숫자, 일하는 방식, 기술 |
| `src/data/capabilities.ts` | 홈의 AI 역량 지도 (역량 6개 × 프로젝트 근거) |
| `src/data/projects/*.ts` | 프로젝트별 개요, 핵심 구현, 문제 해결 사례, 결과, 한계, 근거 링크 |
| `src/data/projects/index.ts` | 프로젝트 목록. 순서는 각 파일의 `order` |
| `src/content/records/<프로젝트>/*.md` | 상세 기록(맡은 일, 문제 해결, 기술 선택, 수치와 출처). 마크다운 그대로 고친다. 맨 위 `title`·`label`·`order`가 제목, 탭 이름, 탭 순서다 |
| `src/data/charts/*.ts` | 차트 데이터. 프로젝트 파일에서 가져다 문제 해결 사례(`chart`)나 결과 구역(`charts`)에 붙인다 |
| `src/styles/global.css` | 색·글꼴 토큰(맨 위 `:root`)과 전체 스타일 |
| `public/images/<프로젝트>/` | 이미지. 데이터에서는 `/images/...` 경로로 적는다 |

- 수치(`Metric`)의 `basis`에는 분모와 측정 조건을 적는다. 화면에서 수치 아래 작은 글씨로 나온다.
- 각 데이터 파일의 `todo` 배열은 아직 없는 자료 목록이다. 개발 서버에서만 점선 상자로 보이고 배포본에는 나오지 않는다.
- `profile.links`의 빈 값, 빈 `awards`·`certificates`는 화면에 나오지 않는다.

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
/                      표지 · AI 역량 지도 · 프로젝트 카드 · 일하는 방식
/projects/onmaum/      풀려던 문제 → 구조 → 핵심 구현 → 문제 해결 → 결과와 한계 → 기록과 근거
/projects/onmaum/my-work/          상세 기록 (troubleshooting, tech-stack 도 같은 형태)
/projects/gordi/
/projects/devlink/
/projects/thread/
/about/                기술 · 교육 · 수상 · 자격
```

## 배포 (GitHub Pages)

1. GitHub에 저장소를 만든다. 이름을 `over-ture.github.io`로 하면 주소가 `https://over-ture.github.io/`가 된다.
2. 저장소 Settings → Pages → Source를 **GitHub Actions**로 바꾼다.
3. Settings → Secrets and variables → Actions → Variables에 `SITE_URL`(`https://over-ture.github.io`)을 넣는다. 저장소 이름이 `<계정>.github.io`가 아니면 `BASE_PATH`에 `/저장소이름`도 넣는다.
4. `main` 브랜치에 push하면 `.github/workflows/deploy.yml`이 빌드하고 배포한다.

## 아직 없는 것

- 프로필: 사진, 수상·자격증
- 고르디 블라인드 평가 도구 화면, DevLink 회고 문안
