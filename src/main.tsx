import { lazy, StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { QueryClientProvider } from '@tanstack/react-query';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import './styles/global.scss';
import App from './App.tsx';
import RouteError from './components/routeError/routeError';
import { createQueryClient } from './utils/queryClient';

// 페이지별로 청크를 나눠 첫 화면에 필요한 코드만 내려받습니다.
// (로딩 중 표시는 App의 Suspense가 담당)
const HomePage = lazy(() => import('./pages/home/home'));
const WatchlistPage = lazy(() => import('./pages/watchlist/watchlist'));
const PortfolioPage = lazy(() => import('./pages/portfolio/portfolio'));
const DashboardPage = lazy(() => import('./pages/dashboard/dashboard'));
const NotFoundPage = lazy(() => import('./pages/notFound/notFound'));

// 예전 버전은 설정 화면에서 입력한 API 키를 브라우저에 저장했습니다.
// 이제 키는 .env.local에서만 읽으므로 남아 있는 키를 지웁니다.
localStorage.removeItem('stock-pulse-settings');

const queryClient = createQueryClient();
const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                // 페이지 에러를 레이아웃 안에서 처리해 헤더를 유지합니다.
                errorElement: <RouteError />,
                children: [
                    { index: true, element: <HomePage /> },
                    { path: 'watchlist', element: <WatchlistPage /> },
                    { path: 'portfolio', element: <PortfolioPage /> },
                    { path: 'dashboard', element: <DashboardPage /> },
                    { path: '*', element: <NotFoundPage /> },
                ],
            },
        ],
    },
]);

createRoot(document.getElementById('root')!).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <RouterProvider router={router} />
        </QueryClientProvider>
    </StrictMode>,
);
