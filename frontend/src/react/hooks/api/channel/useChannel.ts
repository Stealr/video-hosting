import { useQuery } from '@tanstack/react-query';
import { getChannelBySlug } from '@/react/services/api/channel';

export function useChannel(slug: string) {
    return useQuery({
        queryKey: ['channel', slug],
        queryFn: () => getChannelBySlug(slug),
        enabled: Boolean(slug),
    });
}

