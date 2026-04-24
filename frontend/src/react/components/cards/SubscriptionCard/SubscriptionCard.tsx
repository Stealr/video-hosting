import Avatar from '@components/lib/Avatar/Avatar';
import SubscribersLabel from '@components/lib/Labels/SubscribersLabel/SubscribersLabel';
import MenuButton from '@components/buttons/MenuButton/MenuButton';
import type { MenuOption } from '@components/ui/Popups/Popover/popoverContent/MenuOptionsContent/MenuOptionsContent';
import styles from './SubscriptionCard.module.scss';
import useWindowWidth from '@hooks/useWindowWidth';

import { stopPropagation } from '@/react/helper/stopPropagation';
import { Link, useNavigate } from 'react-router-dom';
import { routerPaths } from '@/react/app/routerPaths';

import NotifIcon from '@assets/svg/bell.svg?react';
import NotifActiveIcon from '@assets/svg/bellActive.svg?react';
import PlusIcon from '@assets/svg/plus.svg?react';

import UnsubscribeIcon from '@assets/svg/circleX.svg?react';
import VolumeOff from '@assets/svg/volumeOff.svg?react';
import { useTranslation } from 'react-i18next';

type SubscriptionCardProps = {
    id: string;
    name: string;
    avatarUrl: string;
    subscribersCount: number;
    description: string;
    isSubscribed: boolean;
    notificationsEnabled: boolean;
    /** Called when user chooses unsubscribe from the menu */
    onUnsubscribe?: () => void | Promise<void>;
};

function SubscriptionCard({
    id,
    name,
    avatarUrl,
    subscribersCount,
    description,
    isSubscribed,
    notificationsEnabled,
    onUnsubscribe,
}: SubscriptionCardProps) {
    const { t } = useTranslation();
    const sizeAvatar = useWindowWidth() <= 800 ? 's62' : 's160';

    const navigate = useNavigate();

    const SUBSCRIBE_OPTIONS: MenuOption[] = [
        {
            label: `${isSubscribed ? t('subscriptionCard.unsubscribe') : t('subscriptionCard.subscribe')}`,
            value: 'unsubscribe',
            icon: isSubscribed ? UnsubscribeIcon : PlusIcon,
        },
        {
            label: `${
                notificationsEnabled
                    ? t('subscriptionCard.disableNotifications')
                    : t('subscriptionCard.enableNotifications')
            }`,
            value: 'enable_notifications',
            icon: notificationsEnabled ? VolumeOff : NotifActiveIcon,
        },
    ];

    const handleSubscribeOption = (option: MenuOption) => {
        if (option.value === 'unsubscribe' && onUnsubscribe) {
            void onUnsubscribe();
            return;
        }
    };

    const handleClickSubCard = () => {
        navigate(routerPaths.channel(id));
    }

    return (
        <div className={styles.subscriptionCard} onClick={handleClickSubCard}>
            <Link to={routerPaths.channel(id)} onClick={stopPropagation}>
                <Avatar size={sizeAvatar} image={avatarUrl} />
            </Link>

            <div className={styles.infoSection}>
                <div className={styles.textContent}>
                    <div className={styles.header}>
                        <Link to={routerPaths.channel(id)} onClick={stopPropagation}>
                            <h2 className={styles.name} title={name}>
                                {name}
                            </h2>
                        </Link>
                        <SubscribersLabel subs={subscribersCount} />
                    </div>

                    <div onClick={stopPropagation}>
                        <MenuButton
                            menuOptions={SUBSCRIBE_OPTIONS}
                            onOptionClick={handleSubscribeOption}
                            icon={
                                isSubscribed
                                    ? notificationsEnabled
                                        ? NotifActiveIcon
                                        : VolumeOff
                                    : PlusIcon
                            }
                            sizeOptionIcon="sm"
                        >
                            {isSubscribed
                                ? t('subscriptionCard.subscribed')
                                : t('subscriptionCard.subscribe')}
                        </MenuButton>
                    </div>
                </div>

                <div className={styles.wrapperMenuButton}>
                    <p className={styles.description}>{description}</p>
                </div>
            </div>
        </div>
    );
}

export default SubscriptionCard;
