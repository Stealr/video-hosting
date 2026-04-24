import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/react/context/AuthContext';
import { getMySubscriptions } from '@/react/services/api/userLibrary';

export function useMySubscriptions() {
    const { isAuthenticated } = useAuth();

    return useQuery({
        queryKey: ['mySubscriptions'],
        queryFn: getMySubscriptions,
        enabled: isAuthenticated,
    });
}
