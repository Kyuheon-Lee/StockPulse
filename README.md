# StockPulse

미국 주식 데이터를 기반으로 관심 종목, 포트폴리오, 대시보드를 한 곳에서 확인하는 투자 시뮬레이션 UI입니다. Finnhub API를 사용하며, **API 키가 없어도 샘플 데이터로 모든 기능을 체험할 수 있는 데모 모드**로 바로 실행됩니다. 실제 시세는 본인의 Finnhub 키를 설정하면 조회됩니다.

<img width="1192" height="867" alt="Screenshot 2026-01-11 at 6 31 56 PM" src="https://github.com/user-attachments/assets/3a64ad32-2e52-48ca-b00a-00ab64401a58" />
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
    - Finnhub WebSocket 실시간 체결 데이터 구독
    - 매수/매도 시뮬레이션과 평균단가/평가손익 계산
    - 기업 상세 정보(거래소, 산업, 국가 등)
- 검색
    - 입력 중 자동완성(debounce), ↑/↓/Enter/Esc 키보드 탐색
- 설정
    - Finnhub API 키 등록/삭제, 저장 전 키 유효성 확인
    - 키는 브라우저 저장소에 영속 저장

## 주식 매수 & 나의 주식 예시
https://github.com/user-attachments/assets/b11fa09d-9bc7-47c0-8014-aedda3fe2854
## 주식 검색
https://github.com/user-attachments/assets/a520e7a7-a3a9-4360-aca7-a22e34c52c9c
## 뉴스 보기
https://github.com/user-attachments/assets/d7199247-ad13-48eb-8134-e039ea36082e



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
- 설정
    - Finnhub API 키 입력 후 저장
    - 키가 없으면 데모 모드로 동작 (상단 배너 표시)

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
    - 키는 `settingsStore`에 저장된 값 (없으면 `VITE_FINNHUB_API_KEY`)

### 데이터 패칭

- React Query 기반 훅
    - `useSearchQuote`, `useCompanyProfile`, `useMarketNews`, `useCompanyNews`, `useMarketStatus`, `useSearchSymbol`
- 캐시/재조회 정책은 각 훅에 명시
- `src/utils/queryClient.ts`: 전역 기본 옵션 (4xx 응답은 재시도하지 않음)
- `src/utils/queryKeys.ts`: 쿼리 키 팩토리

### 상태 관리

- `src/stores/stockStore.ts`
    - 관심 목록, 포지션, 거래 내역을 `zustand persist`로 영속 저장
- `src/stores/settingsStore.ts`
    - Finnhub API 키를 `zustand persist`로 저장

### 실시간 시세

- `useRealtimeTrade` 훅으로 Finnhub WebSocket 구독
    - 종목 변경 시 구독/해제 처리
    - 최신 체결값을 즉시 반영
    - 데모 모드에서는 기준가 주변으로 움직이는 가짜 체결가를 2초마다 생성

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
2. 아래 두 방법 중 하나로 키 설정
    - **환경변수**: `.env.example`을 `.env.local`로 복사한 뒤 키 입력 (`.env.local`은 커밋되지 않음)
        ```bash
        cp .env.example .env.local
        ```
    - **앱 설정 화면**: 키를 입력하고 저장 (브라우저 로컬 저장소에 보관)
3. 설정 화면에 저장한 키가 환경변수보다 우선합니다.

> `VITE_` 환경변수는 빌드 결과물에 그대로 포함됩니다. 로컬 실행에는 문제없지만, 빌드해서 공개 배포할 때는 키를 넣지 마세요.

## 품질 관리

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
    settings/
    watchlist/
  stores/
    settingsStore.ts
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
