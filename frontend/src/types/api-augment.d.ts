import type { components } from '@/types/api';

declare module '@/types/api' {
    export interface components {
        schemas: components['schemas'] & {
            VideoListItem: components['schemas']['VideoListItem'] & {
                likes?: number;
                dislikes?: number;
                commentsCount?: number;
            };
            VideoDetails: components['schemas']['VideoDetails'] & {
                likes?: number;
                dislikes?: number;
                commentsCount?: number;
                myReaction?: 'like' | 'dislike' | null;
                author?: {
                    id: number;
                    username: string;
                    displayName: string;
                    avatarUrl: string | null;
                    subscribersCount: number;
                } | null;
            };
        };
    }
}

