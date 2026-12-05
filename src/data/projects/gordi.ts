import type { Project } from '../types';
import { modelEvalChart, tpoChart, vlmVotesChart } from '../charts/gordi';

export const gordi: Project = {
  slug: 'gordi',
  order: 3,
  featured: true,
  title: '고르디 (Gordi)',
  tagline: '함께 고르는 AI 패션 서비스',
  summary:
    '예산·취향·상황에 맞는 옷을 추천받고, 친구들과 같은 티어표에서 비교하며 아바타 가상 피팅으로 착장을 확인하는 서비스입니다. AI 담당으로 상품 데이터 구축부터 추천·가상 피팅 API, 모델 평가와 배포 연동까지 맡았습니다.',
  period: '2026-07-09 ~ 08-10',
  course: 'SSAFY 15기 팀 프로젝트 · AI 추천 · 웹 서비스',
  team: '7인 (Frontend 3 · Backend 3 · AI 1)',
  role: 'AI 담당 (1인)',
  scope: [
    'AI 기능·일정 설계',
    '의류 데이터 수집·검수',
    '멀티모달 추천',
    '가상 피팅',
    '평가 도구',
    'AI 서버 배포 연동',
  ],
  boundary: '서비스 화면, 인증, 방, WebRTC, 티어표 동기화는 FE/BE 팀원이 구현했습니다.',
  stack: ['Python', 'FastAPI', 'NumPy', '멀티모달 임베딩', 'VLM', 'OpenRouter', 'MySQL', 'S3', 'Docker'],
  headline: [
    {
      value: '0.7723 → 0.9267',
      label: '상황(TPO) 추천 macro 적합률',
      basis: '24개 쿼리, 팀 판정 1,440 → 1,680건, 카탈로그 확장·태깅 함께 적용',
    },
    {
      value: '933표',
      label: '블라인드 평가로 이미지 모델 선정',
      basis: '7개 후보 → 4개 재평가, 평가자 7명',
    },
    {
      value: '250ms → 25ms',
      label: '15k 벡터 검색의 기록된 최악 케이스',
      basis: '로컬 검색 단계 실측, 전체 API 응답시간과 구분',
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
    caption: '방 화면입니다. 왼쪽이 AI 가상 피팅, 가운데가 친구들과 함께 쓰는 티어표입니다. 화면은 팀원이 구현했고, 저는 추천 목록과 피팅 이미지를 생성하는 API를 맡았습니다.',
  },
  problem: [
    '단순히 AI API를 호출하는 것만으로는 서비스에 필요한 품질을 얻기 어려웠습니다. 추천 순위가 그럴듯해도 카탈로그에 상황에 맞는 옷이 부족했고, 이미지 모델은 의상 사진 속 인물을 아바타 대신 그리기도 했습니다.',
    '또한 외부 API가 실패할 때 규칙 기반 결과를 반환하더라도, 응답이 지나치게 늦어지면 사용자 경험에서는 실패와 같았습니다.',
  ],
  question:
    '무엇을 기준으로 측정하고 개선할지 정의하기 위해, 평가 기준을 먼저 만들고 원인을 좁힌 뒤 데이터·코드·프롬프트를 수정해 같은 기준으로 재평가하는 과정을 반복했습니다.',
  architecture: {
    figure: {
      src: '/images/gordi/architecture.webp',
      alt: '고르디 전체 시스템 구조도',
      caption: '팀 전체 시스템 구조(최종 발표 자료)입니다. AI 서버는 Nginx의 /ai 경로 뒤에 있는 FastAPI 서버입니다.',
    },
    diagram: [
      '[추천]',
      '사용자 조건 ─→ Spring Boot (후보 상품·서비스 상태) ─→ FastAPI /rank',
      '상품 이미지·메타데이터 ─→ 정규화·검수·TPO 태깅 ─→ 임베딩 스냅샷 ─→ FastAPI /rank',
      '/rank : 벡터 유사도 + 규칙 점수 ─→ 조건에 따른 VLM 재정렬 ─→ 추천 순위·이유 ─→ Spring Boot',
      '',
      '[가상 피팅]',
      '아바타 + 의상 + 선택 사이즈 ─→ FastAPI /try-on (202 접수)',
      '   ─→ 역할 분리 프롬프트 ─→ 이미지 생성 ─→ 상태·결과 콜백 ─→ Spring Boot',
    ].join('\n'),
    note: '추천은 벡터 경로가 실패하면 결정적 키워드 baseline으로, 개별 VLM 판정이 실패하면 기존 규칙 점수로 전환합니다.',
  },
  builds: [
    {
      title: '상품 데이터 파이프라인',
      what: '수집한 의류를 정규화하고 이미지·사이즈 검수, S3 업로드, MySQL 시드, 임베딩 스냅샷 생성으로 이어지는 파이프라인을 구축했습니다. 서비스 카탈로그는 15,192건입니다.',
      why: 'S3 업로드는 멱등으로, DB 시드는 트랜잭션으로 묶었습니다. 임베딩 캐시 키에서 환경별 상품 ID를 제외해, DB를 옮긴 뒤 1,991건 스냅샷을 다시 발행할 때 임베딩 API를 한 번도 다시 호출하지 않았습니다.',
      tech: ['Python', 'S3', 'MySQL'],
    },
    {
      title: '멀티모달 추천 /rank',
      what: '텍스트와 이미지를 반영한 상품 임베딩, 조건 필터, 규칙 기반 궁합 점수, 선택적 VLM 재정렬을 결합했습니다. 벡터 검색을 NumPy 행렬 연산으로 바꿔 15k 규모의 기록된 최악 케이스를 250ms에서 25ms로 줄였습니다.',
      why: '외부 모델에만 의존하면 모델 장애가 곧 서비스 장애로 이어집니다. 벡터 경로와 VLM 판정에 각각 결정적 대체 경로를 두고, 리랭크 대기에는 기본 30초 deadline을 설정했습니다.',
      tech: ['FastAPI', 'NumPy', '멀티모달 임베딩', 'VLM', 'OpenRouter'],
    },
    {
      title: '비동기 가상 피팅 /try-on',
      what: '오래 걸리는 이미지 생성 요청을 202로 접수하고 PROCESSING → SUCCEEDED/FAILED 상태를 Spring에 콜백하도록 구현했습니다. 아바타와 의상 이미지의 역할을 분리한 프롬프트로 의상 사진 속 인물이 아바타를 대체하는 오염을 막았습니다.',
      why: '모델은 블라인드 평가로 선정했습니다. 같은 입력으로 7개 후보를 돌려 모델명을 가린 채 비교했고, 2단계 933표를 거쳐 Nano Banana 2를 선정했습니다 (최종 종합 72.7점, 2위 52.5점).',
      tech: ['FastAPI', '이미지 생성 API', '블라인드 평가 웹 도구'],
      figure: {
        src: '/images/gordi/tryon.webp',
        alt: '아바타 프리셋과 가상 피팅 생성 결과 두 장',
        caption: '왼쪽부터 아바타 프리셋, 상·하의를 입힌 생성 결과 두 장입니다(최종 발표 자료에서 발췌).',
      },
    },
  ],
  cases: [
    {
      title: '순위 지표는 높지만 상황별 후보가 부족했던 문제',
      symptom:
        '전체 TPO 적합률은 0.7723이었지만 첫 출근(0.49)·면접(0.54) 등 특정 상황에서 실패했습니다.',
      cause:
        '순위 로직보다 캐주얼 편중 재고와 상황 메타데이터 부족이 원인이었습니다.',
      action:
        '24개 쿼리 팀 판정 도구를 만들고, 상황 균형 수집·VLM 태깅·재임베딩을 진행했습니다.',
      result:
        '15,192건 카탈로그 재평가에서 24개 중 20개 쿼리가 개선돼 전체 적합률이 0.1544 올랐습니다.',
      compare: {
        label: 'TPO macro 적합률',
        before: '0.7723',
        after: '0.9267',
        beforeLabel: '1,991건',
        afterLabel: '15,192건',
        basis: '24개 쿼리 × 추천 10건, 6명 1,440판정 → 7명 1,680판정',
      },
      chart: tpoChart,
    },
    {
      title: 'VLM 재정렬의 선택적 생략 기준 설계',
      symptom:
        'VLM 재정렬은 블라인드 72표에서 우세(35승 19패)했지만 평균 응답이 10.656초로 느렸습니다.',
      causeLabel: '검토한 가설',
      cause:
        '검색 점수 분포로 호출 생략을 예측하려 했으나 선호 이득과 상관이 약해 기각했습니다.',
      action:
        '이득이 작던 면접·하객·데일리 키워드만 생략하고 이미지 질의는 리랭크를 유지했습니다.',
      result:
        '평가 쿼리 12개 중 3개에서 호출 생략이 예상되며, OFF 기준 응답 지연은 0.625초입니다.',
      compare: {
        label: '평균 응답 지연',
        before: '10.656초',
        after: '0.625초',
        beforeLabel: 'VLM ON',
        afterLabel: 'VLM OFF',
        basis: '블라인드 72표에서 ON 35승 · 19패 · 18무',
      },
      chart: vlmVotesChart,
    },
  ],
  results: [
    { value: '0.9267', label: 'TPO macro 적합률', basis: '개선 전 0.7723, 24개 쿼리, 팀 판정' },
    { value: '72.7점', label: '선정 모델의 최종 종합 점수', basis: '내부 블라인드 평가, 2위 52.5점' },
    { value: '25ms', label: '15k 벡터 검색의 기록된 최악 케이스', basis: '개선 전 250ms, 로컬 검색 단계' },
    { value: '0회', label: '재배포 시 임베딩 API 호출', basis: 'DB ID 변경 후 1,991건 스냅샷 재발행' },
    { value: '30초', label: '리랭크 단계 deadline', basis: '212.74초 대기 사례 후 도입, 전체 요청 SLA 제외' },
    { value: '64.8%', label: 'VLM ON 선호', basis: '무승부 제외, 블라인드 72표' },
  ],
  charts: [modelEvalChart],
  limits: [
    '내부 평가의 개선 수치를 실제 구매 전환율이나 모든 사용자에게 그대로 일반화할 수는 없습니다.',
    '가상 피팅은 실제 치수를 참고해 생성한 이미지이며, 물리 기반 3D 시뮬레이션이나 착용감 보증이 아닙니다.',
    '933표는 팀원이 함께 수행한 평가입니다. 반복 노출을 포함하므로 서로 독립인 표본으로 해석하지 않습니다.',
  ],
  retro: [
    '평가 도구는 모델을 선정하는 용도로 끝나지 않았습니다. 카탈로그 부족, 불필요한 VLM 호출, fallback으로 가려진 장애를 찾아내는 기준 역할을 했습니다.',
    '다음 단계에서는 외부 사용자와 새로운 상황에 대한 평가, 공급자 장애 시 리소스 회수까지 검증해야 합니다.',
  ],
  links: [
    {
      label: '팀 GitLab 저장소 (고르디)',
      href: 'https://lab.ssafy.com/s15-webmobile1-sub1/S15P11D105',
      access: 'ssafy',
    },
  ],
  todo: [
    '블라인드 평가 도구 화면 (도구를 다시 실행해 캡처 필요)',
    '착용컷 인물 오염 전후 예시 (발표 자료의 예시는 타사 상품 모델 사진이어서 제외)',
  ],
  slideSummary: {
    features: [
      { lead: '15,192건 데이터 파이프라인', text: '의류 정규화·검수·S3 업로드·임베딩 스냅샷 구축' },
      { lead: '멀티모달 추천 (/rank)', text: '텍스트·이미지 임베딩, 규칙 점수, 선택적 VLM 재정렬 결합' },
      { lead: '비동기 가상 피팅 (/try-on)', text: '202 접수·콜백 구조 및 블라인드 평가 웹 도구 구현' },
    ],
    troubleshooting: [
      { lead: 'TPO 상황별 추천 개선 (+0.1544)', text: '24개 쿼리 평가 도구 구축 후 15k 카탈로그 확장·태깅 적용' },
      { lead: 'VLM 지연(10.656초) 제어', text: '선택적 생략 규칙과 기본 30초 deadline 적용' },
    ],
    outcome: [
      { lead: '블라인드 모델 선정', text: '7개 후보 2단계 평가로 Nano Banana 2 채택(종합 72.7점)' },
      { lead: '검색 250ms → 25ms', text: '15k 벡터 검색 단축 및 해시 캐시로 재발행 API 호출 0회' },
    ],
    aiNote: [
      { lead: '역할 분리 프롬프트', text: 'PERSON BASE·GARMENT ONLY 분리로 인물 오염 차단' },
      { lead: '블라인드 정량 검증', text: '가상 피팅·VLM ON/OFF(72표) 블라인드 투표로 품질과 지연 비교' },
    ],
  },
  techReasons: [
    {
      name: 'FastAPI · Pydantic',
      reason: '데이터 파이프라인과 HTTP API를 Python으로 통일하고, Spring Boot와의 입출력 계약을 스키마로 엄격히 검증하기 위해 사용했습니다.',
    },
    {
      name: 'Gemini Embedding 2 · NumPy',
      reason: '상품명·태그·이미지를 결합한 768차원 임베딩과 NumPy 코사인 유사도 행렬 연산으로 15k 벡터 검색 최악 지연을 250ms에서 25ms로 줄였습니다.',
    },
    {
      name: 'VLM · OpenRouter · 대체 경로',
      reason: '후보 재정렬과 이유 생성을 담당하되, 외부 모델 장애 시 키워드 baseline과 규칙 점수로 즉시 전환하고 30초 deadline을 두어 서비스 실패를 막았습니다.',
    },
    {
      name: 'Nano Banana 2 · S3 · MySQL',
      reason: '7개 후보 2단계 블라인드 평가에서 1위(72.7점, 2위 52.5점)를 기록한 피팅 모델을 채택하고, 멱등 S3 업로드와 트랜잭션 DB 시드로 15,192건을 적재했습니다.',
    },
  ],
  aiUsage: {
    where:
      '768차원 멀티모달 상품 임베딩 생성, VLM 기반 TPO 속성 태깅·후보 재정렬·추천 이유 생성, 그리고 가상 피팅 이미지 생성(Nano Banana 2)에 활용했습니다.',
    fixed:
      '의상 사진 속 인물이 아바타를 덮어쓰던 문제를 PERSON BASE·GARMENT ONLY 역할 분리 프롬프트로 차단하고, 허용 어휘·상품 근거 검증 가드와 30초 deadline·선택적 VLM 생략 규칙을 직접 구현했습니다.',
    verified:
      '모델명을 가린 블라인드 평가 도구(2단계 이미지 비교, VLM ON/OFF 72표)와 24개 상황 쿼리별 팀 판정(1,440 → 1,680건)으로 품질과 지연 트레이드오프를 검증했습니다.',
    impact:
      '24개 상황 쿼리 중 20개의 적합률을 높이고, 품질 개선과 지연 시간(VLM ON 10.656초 vs OFF 0.625초)을 데이터로 따져 선택적 호출 기준을 정립했습니다.',
  },
};
