import styles from './notifications.module.scss';
import Avatar from '@components/lib/Avatar/Avatar';
import EllipsisBtn from '@components/buttons/EllipsisBtn/EllipsisBtn';

interface NotificationItemProps {
    text: string;
    time: string;
}

const NotificationItem = ({ text, time }: NotificationItemProps) => {
    return (
        <div className={styles.item}>
            <Avatar image={''} size={'s48'} />

            <div className={styles.content}>
                <div className={styles.text} title={text}>
                    {text}
                </div>
                <div className={styles.time}>{time}</div>
            </div>
            <img src={'src'} className={styles.thumbnail} />
            <EllipsisBtn />
        </div>
    );
};

export default NotificationItem;
