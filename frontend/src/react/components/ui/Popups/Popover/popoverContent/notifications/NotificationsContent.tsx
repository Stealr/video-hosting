import NotificationItem from './NotificationItem';
import styles from './notifications.module.scss';
import SettingsIcon from '@assets/svg/settings.svg?react';
import { useTranslation } from 'react-i18next';

const mockData = [
    // {
    //     id: 1,
    //     text: 'Какое-то очень интересное уведомление.. Какое-то очень интересное уведомление.. Какое-то очень интересное уведомление.. Какое-то очень интересное уведомление..',
    //     time: '1 месяц назад',
    // },
    // {
    //     id: 2,
    //     text: 'Какое-то очень интересное уведомление..',
    //     time: '1 месяц назад',
    // },
    // {
    //     id: 3,
    //     text: 'Какое-то очень интересное уведомление.. Какое-то очень интересное уведомление..',
    //     time: '1 месяц назад',
    // },
    // {
    //     id: 4,
    //     text: 'Какое-то очень ',
    //     time: '1 месяц назад',
    // },
    // {
    //     id: 5,
    //     text: 'Какое-то очень ',
    //     time: '1 месяц назад',
    // },
    // {
    //     id: 6,
    //     text: 'Какое-то очень ',
    //     time: '1 месяц назад',
    // },
    // {
    //     id: 7,
    //     text: 'Какое-то очень ',
    //     time: '1 месяц назад',
    // },
];

const NotificationsContent = () => {
    const { t } = useTranslation();
    return (
        <div className={styles.notifications}>
            <div className={styles.header}>
                <h2>{t('notificationsPopup.notifications')}</h2>
                <SettingsIcon className='icon' style={{ cursor: 'pointer' }} />
            </div>
            <div className={styles.list}>
                {mockData.map((item) => (
                    <NotificationItem key={`notifItem${item.id}`} text={item.text} time={item.time} />
                ))}

                <p className={styles.noNotif}>Уведомлений нет</p>
            </div>
        </div>
    );
};

export default NotificationsContent;
