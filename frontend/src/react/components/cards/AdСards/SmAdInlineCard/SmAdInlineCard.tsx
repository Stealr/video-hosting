import EllipsisBtn from '@components/buttons/EllipsisBtn/EllipsisBtn';
import TimeAgoLabel from '@components/lib/Labels/TimeAgoLabel/TimeAgoLabel';
import styles from './SmAdInlineCard.module.scss';

type AdInlineCardProps = {
    id: string;
    imageUrl: string;
    title: string;
    date: string;
    adUrl: string;
};

function AdInlineCard({ id, imageUrl, title, date, adUrl }: AdInlineCardProps) {
    return (
        <div className={styles.adInlineCard}>
            <div>
                <img src={imageUrl} alt={title} className={styles.thumb} />
            </div>

            <div className={styles.body}>
                <div>
                    <h3 className={styles.title} title={title}>
                        {title}
                    </h3>
                    <p className={styles.adUrl} title={adUrl}>
                        {adUrl}
                    </p>
                </div>

                <TimeAgoLabel date={date} />
            </div>

            <div className={styles.menu}>
                <EllipsisBtn />
            </div>
        </div>
    );
}

export default AdInlineCard;
