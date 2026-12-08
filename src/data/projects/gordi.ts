import type { Project } from '../types';
import { modelEvalChart, tpoChartFocus, vlmVotesChart } from '../charts/gordi';

const repo = 'https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105';
const blob = `${repo}/-/blob/0a4afd481db586639e0c66f14f7a3a45bb277b40`;

export const gordi: Project = {
  slug: 'gordi',
  order: 3,
  featured: true,
  title: '고르디 (Gordi)',
  tagline: '예산·취향·상황에 맞는 옷을 추천받고 함께 고르는 AI 패션 서비스',
  // 검색·공유용 설명 (화면에는 나오지 않는다)
  summary:
    '예산·취향·입을 상황(TPO)에 맞는 옷을 추천받고 친구들과 같은 티어표에서 비교하며 아바타 가상 피팅으로 착장까지 확인하는 서비스. AI 담당 1인으로 의류 15,192건 데이터 구축, 추천·가상 피팅 API, 정량 평가 도구 3종, EC2 배포 연동 담당.',
  period: '2026-07-09 ~ 08-10',
  course: 'SSAFY 15기 팀 프로젝트 · AI 추천 · 웹 서비스',
  team: '7인 (Frontend 3 · Backend 3 · AI 1)',
  role: 'AI 담당 (1인)',
  stack: ['Python', 'FastAPI', 'NumPy', '멀티모달 임베딩', 'VLM', 'OpenRouter', 'MySQL', 'S3', 'Docker'],
  // 홈 카드에는 앞의 2개만 나온다
  headline: [
    {
      value: '0.7723 → 0.9267',
      label: '상황(TPO) 추천 macro 적합률',
      basis: '24개 상황 판정 1,440 → 1,680건, 상품 확장·태깅 함께 적용',
    },
    {
      value: '933표',
      label: '모델명을 가린 비교로 이미지 모델 선정',
      basis: '7개 후보 → 4개 재평가, 팀원 7명 참여',
    },
    {
      value: '250ms → 25ms',
      label: '15k 벡터 검색의 기록된 최악 지연',
      basis: '로컬 검색 단계 측정값, 전체 API 응답 시간과 구분',
    },
  ],
  thumb: {
    src: '/images/gordi/room-thumb.webp',
    alt: '고르디 방 화면으로 왼쪽에 AI 가상 피팅, 가운데에 공동 티어표가 배치된 모습',
    caption: '방 화면 정적 썸네일',
  },
  hero: {
    src: '/images/gordi/room.gif',
    alt: '고르디 방 화면으로 왼쪽에 AI 가상 피팅, 가운데에 공동 티어표가 배치된 모습',
    caption: '방 화면. 왼쪽 AI 가상 피팅, 가운데 공동 티어표. 화면은 팀원 구현, 추천 목록·피팅 이미지를 만드는 API 담당',
  },

  // 01 개요
  overview: {
    background:
      '외부 AI API를 그대로 붙이는 것만으로는 서비스 품질 미달. 상황에 맞는 옷 데이터가 부족하면 어울리지 않는 옷이 추천되고, 외부 호출 1건의 지연이 응답 전체를 멈춤',
    goal: '감이 아닌 평가 기준으로 추천·가상 피팅 품질과 지연을 측정하고, 외부 호출이 실패해도 응답하는 AI 서버 구축',
    features: [
      '예산 · 취향 · 상황(TPO) 기반 의류 추천',
      '친구들과 실시간으로 함께 쓰는 공동 티어표',
      '아바타 가상 피팅으로 착장 확인',
    ],
  },

  // 02 내가 한 일
  scopeMap: [
    { name: '화면 · 실시간 방', detail: 'React · WebRTC · 공동 티어표', owner: 'team' },
    { name: 'Spring Boot 백엔드', detail: '회원 · 후보 상품 · 서비스 상태', owner: 'team' },
    { name: 'AI 서버 (FastAPI)', detail: '/rank 추천 · /try-on 가상 피팅', owner: 'mine' },
    { name: '상품 데이터 · 임베딩', detail: '15,192건 · S3 · MySQL · 스냅샷', owner: 'mine' },
    { name: '외부 모델', detail: '임베딩 · VLM · 이미지 생성', owner: 'external' },
  ],
  builds: [
    {
      title: '의류 15,192건 데이터 파이프라인',
      what: '수집한 의류 데이터를 정규화·검수해 S3·MySQL에 적재하고 임베딩 스냅샷 발행',
      why: '로컬 → EC2로 옮길 때마다 다시 돌려야 함 → 여러 번 실행해도 결과가 같고 외부 API를 다시 부르지 않는 구조',
      how: [
        '멱등 S3 업로드와 트랜잭션 MySQL 시드',
        '임베딩 캐시 키에서 환경마다 바뀌는 DB 상품 ID 제외, 입력 해시만 사용',
      ],
      outputs: [
        { label: '검증된 seed manifest', href: `${repo}/-/commit/16c28a5` },
        { label: 'S3 업로드 · DB 시드', href: `${repo}/-/commit/ce190f7` },
        { label: '캐시 키 변경', href: `${repo}/-/commit/53428fe` },
      ],
      groups: [
        { label: '정규화 · 검수', badge: '15,192건', items: ['이미지 · 사이즈 검수'] },
        { label: '적재', badge: 'S3 · MySQL', items: ['멱등 업로드', '트랜잭션 시드'] },
        { label: '임베딩 스냅샷', badge: '768차원', items: ['상품명 · 태그 · 이미지'] },
      ],
    },
    {
      title: '멀티모달 추천 API (/rank)',
      what: '임베딩 유사도에 조건 필터, 규칙 기반 궁합 점수, 선택적 VLM 재정렬을 결합한 추천 순위 API',
      why: '외부 모델에만 의존하면 호출 1건의 지연이 서비스 전체 장애로 번짐 → 어느 단계가 실패해도 규칙 기반 점수로 응답',
      how: [
        '유사도 계산을 NumPy 행렬 연산으로 교체 (순위 지표 동일 확인)',
        '상품 근거에 없는 추천 이유는 버리는 검증',
      ],
      outputs: [
        { label: '/rank 엔드포인트', href: `${repo}/-/commit/4ec63f2` },
        { label: '오프라인 평가 하네스', href: `${repo}/-/commit/052e09c` },
        { label: '벡터 경로 · 대체 점수', href: `${repo}/-/commit/e463427` },
      ],
      figure: {
        src: '/images/gordi/architecture.webp',
        alt: '고르디 전체 시스템 구조도',
        caption: '팀 전체 시스템 구조 (최종 발표 자료). AI 서버는 Nginx /ai 경로 뒤 FastAPI',
      },
    },
    {
      title: '비동기 가상 피팅 API (/try-on)',
      what: '이미지 생성 요청을 202로 접수하고 진행 상태·결과를 Spring 백엔드에 콜백으로 전달',
      why: '의상 사진 속 인물이 아바타를 덮어쓰는 오염 발생 → 아바타(PERSON BASE)와 의상(GARMENT ONLY) 역할을 나눈 프롬프트로 차단',
      how: [
        '이미지 모델은 모델명을 가린 2단계 비교(933표)로 선정',
        '착용 옵션 enum 6종을 자연어 지시문으로 변환',
      ],
      outputs: [
        { label: '202 접수 · 상태 콜백', href: `${repo}/-/commit/a281251` },
        { label: '인물 오염 방지', href: `${repo}/-/commit/c33a76b` },
        { label: '블라인드 평가 웹 도구' },
      ],
      figure: {
        src: '/images/gordi/tryon.webp',
        alt: '아바타 프리셋과 가상 피팅 생성 결과 두 장',
        caption: '왼쪽부터 아바타 프리셋, 상·하의를 입힌 생성 결과 두 장 (최종 발표 자료 발췌)',
      },
    },
  ],
  aiSplit: {
    delegated: [
      '상품 임베딩, 상황(TPO) 태깅, 후보 재정렬, 추천 이유 생성 (임베딩 · VLM)',
      '가상 피팅 이미지 생성 (Nano Banana 2)',
    ],
    decided: [
      '아바타 / 의상 역할 분리 프롬프트, 근거 없는 추천 이유 폐기',
      '30초 종료 시한과 재정렬 생략 규칙',
    ],
    verified: [
      '모델명을 가린 비교: 이미지 모델 933표, VLM ON/OFF 72표',
      '24개 상황 쿼리 팀원 판정 1,440 → 1,680건',
    ],
  },

  // 03 트러블슈팅
  cases: [
    {
      title: '순위 로직이 아니라 옷 데이터가 원인이던 면접 · 첫 출근 추천',
      symptom: '전체 적합률은 0.7723인데 첫 출근 0.49, 면접 0.54 → 어울리지 않는 옷이 자주 추천',
      cause: '24개 상황마다 상위 10건을 사람이 판정하는 도구를 만들어 원인 분리',
      options: [
        { name: '전체 평균 순위 지표로 판단', verdict: '어느 상황이 무너지는지 드러나지 않음' },
        { name: '순위 로직부터 수정', verdict: '판정 결과 원인은 캐주얼에 치우친 상품과 상황 태그 부족' },
        { name: '상품 데이터 확장 + 상황 태깅', verdict: '약한 상황의 후보 자체를 보강', picked: true },
      ],
      action: '부족한 상황별 의류를 보강해 1,991건 → 15,192건. VLM 상황 태깅 → 재임베딩 → /rank 조건에 반영',
      result: '24개 중 20개 상황 적합률 상승. 데이터 · 태깅 · 평가 인원이 함께 바뀌어 변경 하나의 효과로 나누지는 않음',
      compare: {
        label: 'TPO macro 적합률',
        before: '0.7723',
        after: '0.9267',
        beforeLabel: '1,991건 · 6명 1,440판정',
        afterLabel: '15,192건 · 7명 1,680판정',
      },
      chart: tpoChartFocus,
      refs: [
        { label: '전후 집계 JSON', href: `${blob}/ai/eval/baselines/2026-08-06-tpo-2k-vs-15k-comparison.json` },
        { label: 'TPO 배포 기록', href: `${blob}/docs/ai/tpo-15k-deployment-plan.md` },
      ],
    },
    {
      title: '품질 이득과 지연을 함께 재서 정한 VLM 재정렬 생략 기준',
      symptom: 'VLM 재정렬을 켜면 블라인드 72표에서 우세하지만 평균 응답 10.656초 (끌 때 0.625초의 약 17배)',
      cause: '항상 켜면 느리고 끄면 품질 손해 → 언제 생략할지 기준 필요',
      options: [
        { name: '모든 요청에 재정렬', verdict: '평균 10.656초를 전 요청이 부담' },
        { name: '검색 점수 분포로 생략 예측', verdict: '실제 선호 이득과 상관이 낮아 기각' },
        { name: '선호 차이가 작던 질의만 생략', verdict: '면접 · 하객 · 데일리 키워드', picked: true },
      ],
      action: '면접 · 하객 · 데일리 키워드 질의만 재정렬 생략, 이미지 질의는 유지. 설정 하나로 전체 실행(always) 복귀',
      result: '평가 쿼리 12개 중 3개(25%)에서 호출 생략. 쿼리당 6명 내부 평가 기준이라 운영 비용 절감 실측은 아님',
      compare: {
        label: '평균 응답 지연',
        before: '10.656초',
        after: '0.625초',
        beforeLabel: 'VLM 재정렬 ON',
        afterLabel: '생략 경로 (OFF)',
      },
      chart: vlmVotesChart,
      refs: [
        { label: '72표 집계', href: `${blob}/ai/eval/baselines/2026-08-06-vlm-ab-onoff-results.json` },
        { label: '게이팅 검증 기록', href: `${blob}/docs/ai/2026-08-06_vlm_rerank_selective_gating.md` },
      ],
    },
    {
      title: '대체 점수가 있는데도 212.74초 걸린 응답',
      symptom: '외부 VLM 판정 1건의 비정상 응답 → 규칙 기반 점수로 넘어갔지만 최종 응답까지 212.74초',
      cause: '개별 HTTP read timeout만 있고 재정렬 전체 종료 시한 없음. 연결 유지 바이트가 timeout을 계속 갱신 → 병렬 판정이 모두 끝날 때까지 대기',
      action: '/rank · /search 재정렬에 전체 종료 시한 30초. 시한을 넘긴 후보는 즉시 규칙 기반 점수로 응답, 실패 · 시간 초과 건수를 로그에서 분리',
      result: '호출자 대기 시간을 30초 안으로 제한. 이미 돌고 있는 백그라운드 스레드 강제 종료는 미해결',
      compare: {
        label: '재정렬 단계 최대 대기',
        before: '212.74초',
        after: '30초',
        beforeLabel: '장애 당시 실측',
        afterLabel: '종료 시한 (상한)',
      },
      refs: [
        { label: '장애 회고', href: `${blob}/docs/ai/2026-08-07_vlm_rerank_hang_incident.md` },
        { label: '구현 ecd237c', href: `${repo}/-/commit/ecd237c` },
      ],
    },
  ],

  // 04 성과
  results: [
    {
      value: '0.9267',
      label: 'TPO macro 적합률 (개선 전 0.7723)',
      how: '상황별 판정 도구로 약한 상황을 먼저 찾고 → 상품 데이터 확장과 상황 태깅 적용',
      basis: '24개 상황 × 10건, 7명 1,680판정 (팀 내부 평가)',
    },
    {
      value: '72.7점',
      label: '선정 이미지 모델 종합 점수 (2위 52.5점)',
      how: '모델명을 가린 맞비교 도구를 직접 제작 → 후보 7종을 2단계로 평가',
      basis: '팀원 7명 933표 (1차 735 · 2차 198)',
    },
    {
      value: '250ms → 25ms',
      label: '15k 벡터 검색의 기록된 최악 지연',
      how: '파이썬 반복문 내적을 NumPy float64 행렬 연산으로 교체, 순위 지표가 쿼리마다 같은지 먼저 확인',
      basis: '로컬 검색 단계 측정, 전체 API 응답 시간과 구분',
    },
    {
      value: '0회',
      label: '재배포 시 임베딩 API 재호출',
      how: '임베딩 캐시 키를 입력 해시만으로 구성 → DB 상품 ID가 바뀌어도 재사용',
      basis: 'EC2 DB 이전 후 1,991건 스냅샷 재발행',
    },
  ],
  charts: [modelEvalChart],

  // 05 회고
  retro: {
    learned: [
      '모델이 매긴 점수와 사람이 느끼는 완성도는 다름 → 평가 도구를 먼저 만들어야 원인(로직 vs 데이터)을 숫자로 구분',
      '대체 경로가 있어도 전체 종료 시한이 없으면 지연은 그대로',
    ],
    lacking: [
      '적합률 개선은 팀 내부 평가 → 구매 전환이나 외부 사용자로 일반화 불가',
      '933표는 같은 생성물의 반복 노출 포함, 독립 표본 아님',
      '가상 피팅은 생성 이미지 → 3D 시뮬레이션이나 착용감 보증 아님',
    ],
    next: [
      '평가를 팀 내부에서 외부 사용자로 확대',
      '공급자 장애 시 백그라운드 작업 회수까지 검증',
    ],
  },
  links: [
    {
      label: '팀 GitLab 저장소 (고르디)',
      href: repo,
      access: 'ssafy',
    },
  ],
  todo: [
    '블라인드 평가 도구 화면 (도구를 다시 실행해 캡처 필요)',
    '착용컷 인물 오염 전후 예시 (발표 자료의 예시는 타사 상품 모델 사진이어서 제외)',
  ],
};
