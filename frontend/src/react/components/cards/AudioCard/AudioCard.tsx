import { Link } from 'react-router-dom';
import EllipsisBtn from '@components/buttons/EllipsisBtn/EllipsisBtn';
import styles from './AudioCard.module.scss';
import { routerPaths } from '@/react/app/routerPaths';

type AudioCardProps = {
    id: string;
    imageUrl: string;
    title: string;
    author: string;
};

const AudioCard = ({ id, imageUrl, title, author }: AudioCardProps) => {
    return (
        <Link to={routerPaths.viewAudio(id)}>
            <li className={styles.card}>
                <img src={imageUrl} alt={title} className={styles.image} />
                <div className={styles.bottom}>
                    <div className={styles.info}>
                        <p className={styles.title} title={title}>
                            {title}
                        </p>
                        <span className={styles.author} title={author}>
                            {author}
                        </span>
                    </div>
                    <EllipsisBtn />
                </div>
            </li>
        </Link>
    );
};

export default AudioCard;
