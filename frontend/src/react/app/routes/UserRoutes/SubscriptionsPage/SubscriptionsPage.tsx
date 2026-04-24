import SubscriptionCard from '@components/cards/SubscriptionCard/SubscriptionCard';
import styles from './SubscriptionsPage.module.scss';
import { useTranslation } from 'react-i18next';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import axios from 'axios';

import { usePageTitle } from '@hooks/usePageTitle';
import { useMySubscriptions } from '@/react/hooks/api/user/useMySubscriptions';
import { unsubscribeFromChannel } from '@/react/services/api/channel';

function SubscriptionsPage() {
    const { t } = useTranslation();
    const helmet = usePageTitle(t('subscriptionsPage.title'));
    const queryClient = useQueryClient();

    const { data: channels = [], isLoading, error } = useMySubscriptions();

    const unsubscribeMutation = useMutation({
        mutationFn: (slug: string) => unsubscribeFromChannel(slug),
        onSuccess: () => {
            void queryClient.invalidateQueries({ queryKey: ['mySubscriptions'] });
            toast.success(t('toast.unsubscribeSuccess'));
        },
        onError: (err) => {
            if (axios.isAxiosError(err) && err.response?.status === 401) {
                return;
            }
            toast.error(t('toast.subscribeError'));
        },
    });

    if (isLoading) {
        return (
            <div className={styles.subscriptionsPage}>
                {helmet}
                <h1 className={styles.title}>{t('subscriptionsPage.title')}</h1>
                <p>{t('subscriptionsPage.loading', { defaultValue: 'Loading...' })}</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className={styles.subscriptionsPage}>
                {helmet}
                <h1 className={styles.title}>{t('subscriptionsPage.title')}</h1>
                <p>{t('subscriptionsPage.error', { defaultValue: 'Failed to load subscriptions.' })}</p>
            </div>
        );
    }

    return (
        <div className={styles.subscriptionsPage}>
            {helmet}
            <h1 className={styles.title}>{t('subscriptionsPage.title')}</h1>

            {channels.length === 0 ? (
                <p>{t('subscriptionsPage.empty', { defaultValue: 'No subscriptions yet.' })}</p>
            ) : (
                <div className={styles.subscriptionsList}>
                    {channels.map((ch) => (
                        <div key={ch.username} className={styles.subscriptionCardWrapper}>
                            <SubscriptionCard
                                id={ch.username}
                                name={ch.displayName}
                                avatarUrl={ch.avatarUrl ?? ''}
                                subscribersCount={ch.subscribersCount}
                                description={ch.description ?? ''}
                                isSubscribed
                                notificationsEnabled={false}
                                onUnsubscribe={() => unsubscribeMutation.mutate(ch.username)}
                            />
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

export default SubscriptionsPage;
