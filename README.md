# StockPulse

미국 주식 데이터를 기반으로 관심 종목, 포트폴리오, 대시보드를 한 곳에서 확인하는 투자 시뮬레이션 UI입니다. Finnhub API를 사용하며, 사용자가 자신의 API 키를 설정해 데이터를 조회하도록 설계되어 있습니다.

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
    - 키가 없으면 주요 페이지는 안내 UI만 표시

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

### API 키 가드

- `src/App.tsx`
    - API 키가 없으면 기본 화면 대신 `ApiKeyNotice`만 렌더링
    - `/settings`는 항상 접근 가능

### 타입 통합

- Finnhub API 응답 타입: `src/types/finnhub.ts`
- 거래/포지션 타입: `src/types/portfolio.ts`

## Finnhub API 키 설정

1. `https://finnhub.io/register`에서 API 키 발급
2. 앱의 설정 페이지에서 키 입력 후 저장
3. 저장된 키는 브라우저 로컬 저장소에 유지

> `.env`의 `VITE_FINNHUB_API_KEY`로도 기본 키를 지정할 수 있지만, 빌드 시 번들에 그대로 포함되므로 공개 배포에는 사용하지 마세요.

## 실행 방법

```bash
npm install
npm run dev
```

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
