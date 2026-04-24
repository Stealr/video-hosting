import { useRef, useState, type ReactNode } from 'react';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';
import styles from './DragDropZone.module.scss';
import { useTranslation } from 'react-i18next';

import clsx from 'clsx';

type DragDropZoneProps = {
    onFilesSelected: (file: File) => void;
    accept?: string;
    icon?: ReactNode;
    text?: string;
    hintText?: string;
    hintLocation?: 'right' | 'bottom';
    stretch?: boolean;
    width?: number;
    sizeIcon?: number;
    aspectRatio?: 'audio' | 'video' | 'article';
};

function DragDropZone({
    onFilesSelected,
    accept = 'video/*,image/*',
    icon,
    text,
    hintText,
    hintLocation,
    stretch,
    width,
    sizeIcon,
    aspectRatio,
}: DragDropZoneProps) {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragOver, setIsDragOver] = useState(false);

    const { t } = useTranslation();

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragOver(false);

        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            onFilesSelected(files[0]);
        }
    };

    const handleButtonClick = (e?: React.MouseEvent) => {
        e?.stopPropagation();
        fileInputRef.current?.click();
    };

    const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            onFilesSelected(e.target.files[0]);
        }
    };

    return (
        <div
            className={clsx(styles.dragDropZone, {
                [styles.hintRight]: hintLocation === 'right',
                [styles.hintBottom]: hintLocation === 'bottom',
                [styles.stretch]: stretch,
            })}
        >
            <input
                ref={fileInputRef}
                type="file"
                accept={accept}
                onChange={handleFileInputChange}
                style={{ display: 'none' }}
            />
            <div
                className={clsx(styles.dndZone, {
                    [styles.overing]: isDragOver,
                    [styles.stretch]: stretch,
                    [styles.audio]: aspectRatio === 'audio',
                    [styles.video]: aspectRatio === 'video',
                    [styles.article]: aspectRatio === 'article',
                })}
                style={width ? { width: `${width}rem` } : undefined}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={handleButtonClick}
            >
                <div
                    className={styles.icon}
                    style={
                        sizeIcon ? { width: `${sizeIcon}rem`, height: `${sizeIcon}rem` } : undefined
                    }
                >
                    {icon && icon}
                </div>
                {text && (
                    <>
                        <p className={styles.dndZoneText}>{text}</p>
                        <LargeActionButton
                            color="greyDark"
                            size="compact"
                            onClick={handleButtonClick}
                            type="button"
                        >
                            {t('upload.button')}
                        </LargeActionButton>
                    </>
                )}
            </div>

            {hintText && <p className={styles.hintText}>{hintText}</p>}
        </div>
    );
}

export default DragDropZone;
