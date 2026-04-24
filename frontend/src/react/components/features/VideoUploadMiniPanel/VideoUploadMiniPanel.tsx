import { useTranslation } from 'react-i18next';
import UploadProgressBar from '@components/ui/UploadProgressBar/UploadProgressBar';
import CloseIcon from '@assets/svg/close.svg?react';
import { useStudioMediaUpload } from '@/react/context/StudioMediaUploadContext';
import styles from './VideoUploadMiniPanel.module.scss';

export default function VideoUploadMiniPanel() {
    const { t } = useTranslation();
    const {
        miniPanelVisible,
        miniPanelTitle,
        dismissMiniPanel,
        status,
        uploadProgress,
        processingProgress,
        error,
    } = useStudioMediaUpload();

    if (!miniPanelVisible || !status) {
        return null;
    }

    const isUploading = status === 'uploading';
    const isProcessing = status === 'processing';
    const isReady = status === 'ready';
    const isFailed = status === 'failed';

    let progress = uploadProgress;
    if (isReady) progress = 100;
    else if (isProcessing) progress = processingProgress;

    let statusLabel: string | null = null;
    if (isUploading) statusLabel = t('studio.video.progress.uploading');
    else if (isProcessing) statusLabel = t('studio.video.progress.processing');
    else if (isReady) statusLabel = t('studio.video.progress.ready');
    else if (isFailed) statusLabel = t('studio.video.progress.failed', 'Ошибка');

    return (
        <div className={styles.miniPanel} role="status" aria-live="polite">
            <div className={styles.header}>
                <p className={styles.title} title={miniPanelTitle}>
                    {miniPanelTitle}
                </p>
                <button
                    type="button"
                    className={styles.closeBtn}
                    onClick={dismissMiniPanel}
                    aria-label={t('studio.video.miniPanel.close')}
                >
                    <CloseIcon className="icon" />
                </button>
            </div>
            {statusLabel && <p className={styles.statusLine}>{statusLabel}</p>}
            {!isFailed && <UploadProgressBar progress={progress} />}
            {isFailed && error && <p className={styles.errorText}>{error}</p>}
        </div>
    );
}
