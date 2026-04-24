import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
    deleteStudioPublication,
    getStudioPublications,
    type StudioPublication,
} from '@/react/services/api/studio';

const studioPublicationsQueryKey = ['studio', 'publications'] as const;

export function useStudioPublications() {
    return useQuery({
        queryKey: studioPublicationsQueryKey,
        queryFn: getStudioPublications,
    });
}

export function useDeleteStudioPublication() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (id: number) => deleteStudioPublication(id),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: studioPublicationsQueryKey });
        },
    });
}

export type { StudioPublication };

