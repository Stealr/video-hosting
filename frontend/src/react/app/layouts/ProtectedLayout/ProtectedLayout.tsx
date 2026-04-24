import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '@/react/context/AuthContext';
import { routerPaths } from '../../routerPaths';

const ProtectedLayout = () => {
    const { isAuthenticated, isLoading } = useAuth();

    if (isLoading) {
        // Можно добавить loader/spinner во время проверки авторизации
        return <div>Loading...</div>;
    }

    if (!isAuthenticated) {
        // Перенаправляем на главную страницу, если не авторизован
        return <Navigate to={routerPaths.home} replace />;
    }

    return <Outlet />;
};

export default ProtectedLayout;
