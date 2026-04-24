import { useMemo, type ReactNode } from 'react';
import { useFormContext } from 'react-hook-form';
import FormField from '@components/containers/FormField/FormField';
import FormInput from '@components/inputs/FormInput/FormInput';
import TextArea from '@components/inputs/TextArea/TextArea';
import RadioButton from '@components/inputs/RadioButton/RadioButton';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';
import UploadProgressBar from '@components/ui/UploadProgressBar/UploadProgressBar';
import styles from './CreateVideoContentModal.module.scss';
import { useTranslation } from 'react-i18next';
import type { StudioMediaUploadApi } from '@/react/context/StudioMediaUploadContext';

export type CreateVideoFormValues = {
    title: string;
    description: string;
    type: string;
    file?: File;
};

type CreateVideoContentModalProps = {
    onDraft: () => void;
    onPublish: () => void;
    upload: StudioMediaUploadApi;
    file: File;
};

function CreateVideoContentModal({ onDraft, onPublish, upload, file }: CreateVideoContentModalProps) {
    const { t } = useTranslation();
    const { register } = useFormContext<CreateVideoFormValues>();

    const previewUrl = useMemo(() => {
        if (file && file.type.startsWith('video/')) {
            return URL.createObjectURL(file);
        }
        return null;
    }, [file]);

    const isUploading = upload.status === 'uploading';
    const isProcessing = upload.status === 'processing';
    const isReady = upload.status === 'ready';
    const isFailed = upload.status === 'failed';

    let statusLabel: ReactNode = null;
    if (isUploading) statusLabel = t('studio.video.progress.uploading');
    else if (isProcessing) statusLabel = t('studio.video.progress.processing');
    else if (isReady) statusLabel = t('studio.video.progress.ready');
    else if (isFailed) statusLabel = t('studio.video.progress.failed', 'Ошибка');

    return (
        <div className={styles.createVideoContentModal}>
            <div className={styles.content}>
                <div className={styles.form}>
                    <FormField bottomOffset="2.4rem" title={t('studio.video.fields.title.label')}>
                        <FormInput<CreateVideoFormValues>
                            variant="commonV"
                            label="title"
                            register={register}
                            placeholder={t('studio.video.fields.title.placeholder')}
                        />
                    </FormField>

                    <FormField bottomOffset="2.4rem" title={t('studio.video.fields.description.label')}>
                        <TextArea
                            {...register('description')}
                            placeholder={t('studio.video.fields.description.placeholder')}
                        />
                    </FormField>

                    <FormField bottomOffset="2.4rem" title={t('studio.video.fields.format.label')}>
                        <div className={styles.typeSelector}>
                            <RadioButton {...register('type')} value="video">
                                {t('studio.video.types.video')}
                            </RadioButton>
                            <RadioButton {...register('type')} value="short">
                                {t('studio.video.types.short')}
                            </RadioButton>
                            <RadioButton {...register('type')} value="audio">
                                {t('studio.video.types.audio')}
                            </RadioButton>
                        </div>
                    </FormField>
                </div>

                <div className={styles.rightSection}>
                    <div className={styles.preview}>
                        {previewUrl ? (
                            <video src={previewUrl} muted />
                        ) : (
                            <div className={styles.previewPlaceholder}>
                                {file?.name}
                            </div>
                        )}
                    </div>

                    {upload.status && (
                        <div className={styles.progressSection}>
                            <p className={styles.progressLabel}>{statusLabel}</p>
                            {!isFailed && (
                                <UploadProgressBar
                                    progress={
                                        isReady
                                            ? 100
                                            : isProcessing
                                              ? upload.processingProgress
                                              : upload.uploadProgress
                                    }
                                />
                            )}
                            {isFailed && upload.error && (
                                <p className={styles.errorText}>{upload.error}</p>
                            )}
                        </div>
                    )}
                </div>
            </div>

            <div className={styles.actions}>
                <LargeActionButton color="greyLight" size="compact" type="button" onClick={onDraft}>
                    {t('studio.video.actions.draft')}
                </LargeActionButton>
                <LargeActionButton color="red" size="compact" type="button" onClick={onPublish}>
                    {t('studio.video.actions.publish')}
                </LargeActionButton>
            </div>
        </div>
    );
}

export default CreateVideoContentModal;
