import Avatar from '@components/lib/Avatar/Avatar';
import AdButton from '@components/buttons/AdButton/AdButton';
import styles from './AdGridCard.module.scss';

import { type AdCardTypes } from '@/types/AdCards';

function AdGridCard({ thumbnailSrc, adTitle, channelAvatarSrc, channelName }: AdCardTypes) {
    return (
        <div className={styles.adCard}>
            <img src={thumbnailSrc} alt={adTitle} className={styles.thumbnail} />
            <div className={styles.content}>
                <div className={styles.avatar}>
                    <Avatar image={channelAvatarSrc} size={'s48'} />
                </div>
                <div className={styles.textBlock}>
                    <p className={styles.adTitle} title={adTitle}>{adTitle}</p>

                    <div className={styles.adChannel}>
                        <p className={styles.ad}>Реклама</p>
                        <p className={styles.channelName} title={channelName}>{channelName}</p>
                    </div>
                </div>
            </div>
            <div className={styles.controls}>
                <AdButton variant='secondary'>Скрыть</AdButton>
                <AdButton variant='primary'>Перейти</AdButton>
            </div>
        </div>
    );
}

export default AdGridCard;
