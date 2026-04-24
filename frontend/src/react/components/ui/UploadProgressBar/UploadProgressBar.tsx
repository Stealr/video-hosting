import styles from './UploadProgressBar.module.scss';

type UploadProgressBarProps = {
    progress: number;
    fileSize?: string;
};

function UploadProgressBar({ progress }: UploadProgressBarProps) {
    return (
        <div className={styles.uploadProgress}>
            <div className={styles.progressBar}>
                <div className={styles.progressFill} style={{ width: `${progress}%` }} />
            </div>
            <div className={styles.stats}>
                <span className={styles.progress}>{Math.round(progress)}%</span>
            </div>
        </div>
    );
}

export default UploadProgressBar;
