# StockPulse

[![CI](https://github.com/Kyuheon-Lee/StockPulse/actions/workflows/ci.yml/badge.svg)](https://github.com/Kyuheon-Lee/StockPulse/actions/workflows/ci.yml)

미국 주식 데이터를 기반으로 관심 종목, 포트폴리오, 대시보드를 한 곳에서 확인하는 투자 시뮬레이션 UI입니다. Finnhub API를 사용하며, **API 키가 없어도 샘플 데이터로 모든 기능을 체험할 수 있는 데모 모드**로 바로 실행됩니다. 실제 시세는 `.env.local`에 본인의 Finnhub 키를 넣으면 조회됩니다.

![StockPulse 대시보드](docs/screenshots/dashboard.png)

## 주요 기능

- 시장 뉴스
    - Finnhub 시장 뉴스(일반/인수합병) 제공
    - 관심 종목에 대한 기업 뉴스 모아보기
- 관심 목록
    - 종목 카드에서 관심 등록/해제
    - 관심 목록과 카드 상태를 로컬에 저장
- 포트폴리오
    - 보유 종목 요약(매입금액, 평가금액, 손익)
    - 보유 종목 테이블 및 최근 거래 내역
- 대시보드
    - 선택 종목 시세 및 변동률 표시
    - 가격 차트 (전일 종가 기준선, 마우스/키보드로 시점별 가격 확인)
    - Finnhub WebSocket 실시간 체결 데이터 구독
    - 매수/매도 시뮬레이션과 평균단가/평가손익 계산
    - 기업 상세 정보(거래소, 산업, 국가 등)
- 검색
    - 입력 중 자동완성(debounce), ↑/↓/Enter/Esc 키보드 탐색
- API 키 설정
    - `.env.local`의 `VITE_FINNHUB_API_KEY`로 설정 (키가 없으면 데모 모드)
    - 키가 거부되면(401/403) 상단에 오류 배너 표시

## 화면

> 모든 스크린샷은 API 키 없이 실행한 데모 모드 화면입니다.

| 홈 | 관심 목록 |
| --- | --- |
| ![홈: 라이브 방송, 관심 기업 뉴스, 시장 뉴스](docs/screenshots/home.png) | ![관심 목록: 종목 타일](docs/screenshots/watchlist.png) |
| **나의 주식** | **검색 자동완성** |
| ![나의 주식: 총 손익, 보유 종목, 최근 거래](docs/screenshots/portfolio.png) | ![검색: 입력 중 자동완성과 키보드 탐색](docs/screenshots/search.png) |

<p align="center">
  <img src="docs/screenshots/mobile-portfolio.png" alt="모바일 화면: 나의 주식" width="300" />
</p>

## 화면/플로우

- 홈
    - 시장 뉴스 두 섹션(종합, 인수합병) + 관심 기업 뉴스
    - 유튜브 라이브 스트림 카드(채널 라이브 상태 확인)
- 관심 목록
    - 관심 종목 카드 리스트
    - 카드 클릭 시 대시보드로 이동
- 포트폴리오
    - 보유 종목 요약 카드, 테이블, 거래 내역
    - 행 클릭 시 해당 종목 대시보드로 이동
- 대시보드
    - 실시간 가격 변화와 변동률
    - 매수/매도 시뮬레이션
    - 기업 상세 정보
- 공통
    - 키가 없으면 데모 모드 배너, 키가 잘못되면 오류 배너 표시

## 기술 스택

- React 19 + TypeScript
- Vite
- React Router
- TanStack Query (React Query)
- Zustand + persist
- Axios
- Sass (SCSS 모듈)
- Vitest (단위 테스트)

## 구현 상세

### API 계층

- `src/utils/api.ts`
    - Axios 인스턴스 생성
    - 요청 인터셉터에서 API 키를 주입
    - 키는 `src/utils/env.ts`에서 `VITE_FINNHUB_API_KEY`를 읽어 사용

### 데이터 패칭

- React Query 기반 훅
    - `useSearchQuote`, `useCompanyProfile`, `useMarketNews`, `useCompanyNews`, `useMarketStatus`, `useSearchSymbol`
- 캐시/재조회 정책은 각 훅에 명시
- `src/utils/queryClient.ts`: 전역 기본 옵션 (4xx 응답은 재시도하지 않음)
- `src/utils/queryKeys.ts`: 쿼리 키 팩토리

### 상태 관리

- `src/stores/stockStore.ts`
    - 관심 목록, 포지션, 거래 내역을 `zustand persist`로 영속 저장
- `src/stores/apiKeyStatusStore.ts`
    - Finnhub 인증 실패(401/403) 여부 (오류 배너 표시용)

### 실시간 시세

- `useRealtimeTrade` 훅으로 Finnhub WebSocket 구독
    - 종목 변경 시 구독/해제 처리
    - 최신 체결값을 즉시 반영
    - 데모 모드에서는 기준가 주변으로 움직이는 가짜 체결가를 2초마다 생성

### 가격 차트

- `src/components/priceChart/priceChart.tsx`: 차트 라이브러리 없이 인라인 SVG로 구현
    - 전일 종가보다 높으면 초록, 낮으면 빨강 (색만으로 구분하지 않도록 기준선과 ▲/▼ 부호를 함께 표시)
    - 마우스 hover 또는 좌우 방향키로 시점별 가격 확인
- 데이터
    - 데모 모드: 최근 6시간 30분을 5분 간격으로 생성한 샘플 흐름 + 데모 실시간 체결
    - 실제 모드: Finnhub 무료 플랜은 과거 시세(캔들) API를 제공하지 않는 것으로 알려져 있어, 페이지를 연 뒤 WebSocket으로 받은 체결을 이어 그림

### 데모 모드

- API 키가 없으면 `src/utils/api.ts`의 요청 인터셉터가 axios adapter를 `src/demo/demoAdapter.ts`로 교체
    - 실제 API와 같은 경로/응답 형태로 샘플 데이터를 반환하므로 훅과 컴포넌트는 모드를 신경 쓰지 않음
    - 데모 코드는 별도 청크로 지연 로딩되어 실제 모드 번들에는 포함되지 않음
- 샘플 종목: Nasdaq-100 구성 종목 101개 (2026-10-22 기준, [출처](https://en.wikipedia.org/wiki/List_of_NASDAQ-100_companies))
    - 회사명·업종(ICB)은 실제 값, 가격·발행주식수·등락률은 티커 기반 샘플 값
    - 목록에 없는 심볼도 심볼 기반 고정 값으로 동작
- 가격·뉴스는 화면 구성을 보여주기 위한 예시이며 실제 데이터가 아님

### 타입 통합

- Finnhub API 응답 타입: `src/types/finnhub.ts`
- 거래/포지션 타입: `src/types/portfolio.ts`

## 실행 방법

### 바로 실행 (데모 모드)

API 키 없이 샘플 데이터로 모든 화면을 확인할 수 있습니다.

```bash
npm install
npm run dev
```

### 실제 데이터로 실행

1. `https://finnhub.io/register`에서 무료 API 키 발급
2. `.env.example`을 `.env.local`로 복사한 뒤 키 입력 (`.env.local`은 커밋되지 않음)
    ```bash
    cp .env.example .env.local
    # .env.local
    VITE_FINNHUB_API_KEY=발급받은_키
    ```
3. 개발 서버 다시 시작 (`npm run dev`). 키는 서버 시작 시점에 읽힙니다.

> `VITE_` 환경변수는 빌드 결과물에 그대로 포함됩니다. 로컬 실행에는 문제없지만, 빌드해서 공개 배포할 때는 키를 넣지 마세요.

## 품질 관리

`main` 브랜치에 push하거나 PR을 열면 GitHub Actions가 아래 검사를 모두 실행합니다. (`.github/workflows/ci.yml`)

```bash
npm run lint          # ESLint
npm test              # Vitest 단위 테스트
npm run format        # Prettier 포맷 적용
npm run format:check  # Prettier 포맷 검사
```

## 빌드/배포

```bash
npm run build
npm run preview
```

빌드 산출물은 `dist/`에 생성됩니다.

## 폴더 구조

```text
src/
  components/        # 공통 컴포넌트 (likeButton, asyncState, searchBar 등)
  constants/         # 탭 정의
  demo/              # 데모 모드 샘플 데이터, axios adapter, 가짜 체결가
  hooks/             # React Query 훅, useRealtimeTrade 등
  pages/
    dashboard/
    home/
    notFound/
    portfolio/
    watchlist/
  stores/
    stockStore.ts
  styles/
  types/
    finnhub.ts
    portfolio.ts
  utils/
    api.ts
    formatters.ts
    positionMath.ts
    queryClient.ts
    queryKeys.ts
    routes.ts
```
