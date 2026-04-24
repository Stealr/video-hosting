import { useState } from 'react';
import DragDropZone from '@components/inputs/DragDropZone/DragDropZone';
import styles from './UploadFilesContentModal.module.scss';
import { useTranslation } from 'react-i18next';

import UploadIcon from '@assets/svg//upload.svg?react';

const ALLOWED_MIME_PREFIXES = ['video/', 'audio/'];
const MAX_FILE_SIZE = 5 * 1024 * 1024 * 1024; // 5 GB

type UploadFilesContentModalProps = {
    onFileSelected?: (file: File) => void;
    accept?: string;
};

function UploadFilesContentModal({ onFileSelected, accept }: UploadFilesContentModalProps) {
    const { t } = useTranslation();
    const [error, setError] = useState<string | null>(null);

    const handleFileSelect = (file: File) => {
        const isAllowed = ALLOWED_MIME_PREFIXES.some((prefix) => file.type.startsWith(prefix));
        if (!isAllowed) {
            setError(t('upload.errors.invalidType'));
            return;
        }

        if (file.size > MAX_FILE_SIZE) {
            setError(t('upload.errors.tooLarge'));
            return;
        }

        setError(null);
        onFileSelected?.(file);
    };

    return (
        <div className={styles.uploadFiles}>
            <DragDropZone
                onFilesSelected={handleFileSelect}
                accept={accept ?? 'video/*,audio/*'}
                icon={<UploadIcon />}
                text={t('upload.dragDropText')}
                stretch
                sizeIcon={7.5}
            />
            {error && <p className={styles.error}>{error}</p>}
        </div>
    );
}

export default UploadFilesContentModal;