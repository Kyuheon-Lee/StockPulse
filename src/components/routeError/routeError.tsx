import { useRouteError } from 'react-router-dom';
import ErrorMessage from '../errorMessage/errorMessage';

/**
 * 페이지 렌더링 중 발생한 에러를 잡아 보여줍니다.
 * 레이아웃(App) 하위에 연결되어 있어 헤더는 그대로 유지됩니다.
 */
function RouteError() {
    const error = useRouteError();
    console.error(error);

    return (
        <ErrorMessage
            title="문제가 발생했습니다"
            description="페이지를 표시하는 중 오류가 발생했어요. 새로고침하거나 홈으로 이동해 주세요."
            showReload
        />
    );
}

export default RouteError;
