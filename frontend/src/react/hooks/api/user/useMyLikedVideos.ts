import { useQuery } from '@tanstack/react-query';
import { useAuth } from '@/react/context/AuthContext';
import { getMyLikedVideos, type LikedVideosParams } from '@/react/services/api/userLibrary';

export function useMyLikedVideos(params: LikedVideosParams & { enabled?: boolean }) {
    const { isAuthenticated } = useAuth();
    const { enabled: enabledProp = true, ...rest } = params;

    return useQuery({
        queryKey: ['myLikedVideos', rest.type ?? 'all'],
        queryFn: () => getMyLikedVideos(rest),
        enabled: isAuthenticated && enabledProp,
    });
}
