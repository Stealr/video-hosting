import EllipsisBtn from '@components/buttons/EllipsisBtn/EllipsisBtn';
import styles from './LgAdInlineCard.module.scss';

type LgAdInlineCardProps = {
    id: string;
    imageUrl: string;
    title: string;
    date: string;
    adUrl: string;
};

function LgAdInlineCard({ id, imageUrl, title, date, adUrl }: LgAdInlineCardProps) {
    return (
        <div className={styles.lgAdInlineCard}>
            <div className={styles.body}>
                <h3 className={styles.title}>{title}</h3>
                <p className={styles.adUrl}>{adUrl} <span className={styles.adLabel}>РЕКЛАМА</span></p>
            </div>

            <div className={styles.imageContainer}>
                <img src={imageUrl} alt={title} />

                <div className={styles.ellipsisBtn}>
                    <EllipsisBtn />
                </div>
            </div>
        </div>
    );
}

export default LgAdInlineCard;
