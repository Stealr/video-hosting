import Avatar from '@components/lib/Avatar/Avatar';
import SubscribersLabel from '@components/lib/Labels/SubscribersLabel/SubscribersLabel';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';
import styles from './ChannelInfoBar.module.scss';
import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { routerPaths } from '@/react/app/routerPaths';
import { useAuth } from '@/react/context/AuthContext';
import { useModal } from '@hooks/useModal';
import LoginContentModal from '@/react/components/ui/Popups/Modal/modalContent/LoginContentModal/LoginContentModal';
import {
    useChannelSubscribeMutations,
    useChannelSubscription,
} from '@/react/hooks/api/channel/useChannelSubscription';

type ChannelInfoBarProps = {
    channelId?: string;
    channelSlug: string;
    channelUserId: number;
    avatarSrc: string;
    channelName: string;
    /** Legacy string line (e.g. articles) */
    subscriberCount?: string;
    /** Numeric count — renders `SubscribersLabel` (e.g. video author from API) */
    subscribersCount?: number;
    variant: 'flexBetween' | 'flexStart';
};

function ChannelSubscribeControls({
    channelSlug,
    channelUserId,
}: {
    channelSlug: string;
    channelUserId: number;
}) {
    const { t } = useTranslation();
    const { user, isAuthenticated } = useAuth();
    const { openModal } = useModal();
    const { data: subscription, isLoading: subscriptionLoading } = useChannelSubscription(channelSlug);
    const { subscribe, unsubscribe } = useChannelSubscribeMutations(channelSlug);

    const isOwnChannel = Boolean(user?.id && channelUserId && user.id === channelUserId);
    const isSubscribed = subscription?.isSubscribed ?? false;

    if (isOwnChannel) {
        return null;
    }

    const openLogin = () => {
        openModal(<LoginContentModal />, 'small');
    };

    const handleSubscribeClick = () => {
        if (!isAuthenticated) {
            openLogin();
            return;
        }
        if (isSubscribed) {
            unsubscribe.mutate();
        } else {
            subscribe.mutate();
        }
    };

    const subscribePending = subscribe.isPending || unsubscribe.isPending;
    const subscribeLabel = isSubscribed ? t('channelDetail.unsubscribe') : t('channelDetail.subscribe');

    return (
        <LargeActionButton
            type="button"
            color={isSubscribed ? 'greyLight' : 'red'}
            size="compact"
            borderRadius="border50"
            disabled={
                subscribePending ||
                (isAuthenticated && subscriptionLoading && subscription === undefined)
            }
            onClick={handleSubscribeClick}
        >
            {subscribeLabel}
        </LargeActionButton>
    );
}

function ChannelInfoBar({
    avatarSrc,
    channelName,
    subscriberCount,
    subscribersCount,
    channelSlug,
    channelUserId,
    variant,
}: ChannelInfoBarProps) {
    const channelLink = channelSlug ? routerPaths.channel(channelSlug) : null;

    return (
        <div
            className={clsx(styles.channelInfoBar, {
                [styles.flexBetween]: variant === 'flexBetween',
                [styles.flexStart]: variant === 'flexStart',
            })}
        >
            <div className={styles.channelDetails}>
                {channelLink ? (
                    <Link to={channelLink} aria-label={channelName}>
                        <Avatar image={avatarSrc} size="s62" />
                    </Link>
                ) : (
                    <Avatar image={avatarSrc} size="s62" />
                )}
                <div className={styles.channelText}>
                    {channelLink ? (
                        <Link to={channelLink} className={styles.channelName} title={channelName}>
                            {channelName}
                        </Link>
                    ) : (
                        <p className={styles.channelName}>{channelName}</p>
                    )}
                    {subscribersCount != null && subscribersCount >= 0 ? (
                        <div className={styles.subscriberCount}>
                            <SubscribersLabel subs={subscribersCount} />
                        </div>
                    ) : (
                        subscriberCount && <p className={styles.subscriberCount}>{subscriberCount}</p>
                    )}
                </div>
            </div>
            {channelSlug ? (
                <ChannelSubscribeControls channelSlug={channelSlug} channelUserId={channelUserId} />
            ) : null}
        </div>
    );
}

export default ChannelInfoBar;
