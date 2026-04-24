import axios from 'axios';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import { useAuth } from '@/react/context/AuthContext';
import {
    getChannelSubscription,
    subscribeToChannel,
    unsubscribeFromChannel,
    type ChannelDetails,
} from '@/react/services/api/channel';

export function useChannelSubscription(slug: string) {
    const { isAuthenticated } = useAuth();

    return useQuery({
        queryKey: ['channelSubscription', slug],
        queryFn: () => getChannelSubscription(slug),
        enabled: Boolean(slug) && isAuthenticated,
    });
}

export function useChannelSubscribeMutations(slug: string) {
    const queryClient = useQueryClient();
    const { t } = useTranslation();

    const patchChannelCache = (subscribersCount: number) => {
        queryClient.setQueryData(['channel', slug], (old: ChannelDetails | undefined) =>
            old ? { ...old, subscribersCount } : old,
        );
    };

    const subscribe = useMutation({
        mutationFn: () => subscribeToChannel(slug),
        onSuccess: (data) => {
            patchChannelCache(data.subscribersCount);
            queryClient.setQueryData(['channelSubscription', slug], { isSubscribed: true });
            void queryClient.invalidateQueries({ queryKey: ['mySubscriptions'] });
            toast.success(t('toast.subscribeSuccess'));
        },
        onError: (error) => {
            if (axios.isAxiosError(error) && error.response?.status === 401) {
                return;
            }
            toast.error(t('toast.subscribeError'));
        },
    });

    const unsubscribe = useMutation({
        mutationFn: () => unsubscribeFromChannel(slug),
        onSuccess: (data) => {
            patchChannelCache(data.subscribersCount);
            queryClient.setQueryData(['channelSubscription', slug], { isSubscribed: false });
            void queryClient.invalidateQueries({ queryKey: ['mySubscriptions'] });
            toast.success(t('toast.unsubscribeSuccess'));
        },
        onError: (error) => {
            if (axios.isAxiosError(error) && error.response?.status === 401) {
                return;
            }
            toast.error(t('toast.subscribeError'));
        },
    });

    return { subscribe, unsubscribe };
}
