import styles from './PlaylistCard.module.scss'

type PlaylistCardProps = {
    title: string, 
    accessType: string, 
    previewUrl: string
}

function PlaylistCard({ id, title, accessType, previewUrl}: PlaylistCardProps) {
    return ( 
        <div className={styles.playlistCard}>
            <div className={styles.previews}>
                <img src={previewUrl} alt="preview" className={styles.previewImage} />
                {/* два других изображения */}
            </div>
            <div>
                <p className={styles.title}>{title}</p>
                <p className={styles.accessType}>{accessType}</p>
            </div>
        </div>
     );
}

export default PlaylistCard;