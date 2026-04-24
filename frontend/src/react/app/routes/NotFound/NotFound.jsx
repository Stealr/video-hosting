import { usePageTitle } from '@hooks/usePageTitle';
import './not_found.scss';

function NotFoundPage() {
    const helmet = usePageTitle('Страница не найдена');
    return (
        <div>
            {helmet}
            <h1>404 page not found :(</h1>
        </div>
    );
}

export default NotFoundPage;
