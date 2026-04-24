import Avatar from '@components/lib/Avatar/Avatar';
import EllipsisBtn from '@components/buttons/EllipsisBtn/EllipsisBtn';
import TimeAgoLabel from '@components/lib/Labels/TimeAgoLabel/TimeAgoLabel';
import clsx from 'clsx';
import styles from './CommentCard.module.scss';

type CommentCardProps = {
    author: {
        name: string | null;
        avatarUrl: string | null;
    };
    publishedAt: string | null;
    text: string;
    variant?: 'default' | 'compact';
};

function CommentCard({ author, publishedAt, text, variant = 'default' }: CommentCardProps) {
    return (
        <div className={clsx(styles.сommentCard, variant === 'compact' && styles.compact)}>
            <div className={styles.header}>
                <div className={styles.userInfoContainer}>
                    <Avatar image={author.avatarUrl} size={variant === 'default' ? "s48" : "s32"} />
                    <div className={styles.userInfo}>
                        <h3 className={styles.username}>{author.name ?? ''}</h3>
                        {publishedAt && <TimeAgoLabel date={publishedAt} />}
                    </div>
                </div>
                <EllipsisBtn />
            </div>

            <p className={styles.comment}>{text}</p>
        </div>
    );
}

export default CommentCard;
