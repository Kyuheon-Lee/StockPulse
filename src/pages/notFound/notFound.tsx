import ErrorMessage from '../../components/errorMessage/errorMessage';

function NotFoundPage() {
    return (
        <ErrorMessage
            title="페이지를 찾을 수 없습니다"
            description="주소가 잘못되었거나 이동된 페이지입니다."
        />
    );
}

export default NotFoundPage;
