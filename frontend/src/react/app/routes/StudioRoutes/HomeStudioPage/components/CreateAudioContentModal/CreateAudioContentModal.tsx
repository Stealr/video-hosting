import { useFormContext } from 'react-hook-form';
import FormField from '@components/containers/FormField/FormField';
import FormInput from '@components/inputs/FormInput/FormInput';
import TextArea from '@components/inputs/TextArea/TextArea';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';
import UploadProgressBar from '@components/ui/UploadProgressBar/UploadProgressBar';
import styles from './CreateAudioContentModal.module.scss';
import { useTranslation } from 'react-i18next';
import type { useMediaUpload } from '../../hooks/useMediaUpload';

import NoteIcon from '@assets/svg/music_note.svg?react';

export type CreateAudioFormValues = {
    title: string;
    description: string;
};

type CreateAudioContentModalProps = {
    onDraft: () => void;
    onPublish: () => void;
    upload: ReturnType<typeof useMediaUpload>;
    file: File;
};

function CreateAudioContentModal({ onDraft, onPublish, upload, file }: CreateAudioContentModalProps) {
    const { t } = useTranslation();
    const { register } = useFormContext<CreateAudioFormValues>();

    const isUploading = upload.status === 'uploading';
    const isProcessing = upload.status === 'processing';
    const isReady = upload.status === 'ready';
    const isFailed = upload.status === 'failed';

    return (
        <div className={styles.createAudioContentModal}>
            <div className={styles.content}>
                <div className={styles.form}>
                    <FormField bottomOffset="2.4rem" title={t('studio.audio.title.label')}>
                        <FormInput<CreateAudioFormValues>
                            variant="commonV"
                            label="title"
                            register={register}
                            placeholder={t('studio.audio.title.placeholder')}
                        />
                    </FormField>

                    <FormField bottomOffset="2.4rem" title={t('studio.audio.description.label')}>
                        <TextArea
                            {...register('description')}
                            placeholder={t('studio.audio.description.placeholder')}
                        />
                    </FormField>
                </div>

                <div className={styles.rightSection}>
                    <div className={styles.preview}>
                        <div className={styles.audioPlaceholder}>
                            <NoteIcon />
                            <span>{file?.name}</span>
                        </div>
                    </div>

                    {(isUploading || upload.uploadProgress < 100) && upload.uploadProgress > 0 && (
                        <div className={styles.progressSection}>
                            <p className={styles.progressLabel}>{t('studio.video.progress.uploading')}</p>
                            <UploadProgressBar progress={upload.uploadProgress} />
                        </div>
                    )}

                    {(isProcessing || isReady) && (
                        <div className={styles.progressSection}>
                            <p className={styles.progressLabel}>
                                {isReady
                                    ? t('studio.video.progress.ready')
                                    : t('studio.video.progress.processing')}
                            </p>
                            <UploadProgressBar progress={isReady ? 100 : upload.processingProgress} />
                        </div>
                    )}

                    {isFailed && upload.error && (
                        <p className={styles.errorText}>{upload.error}</p>
                    )}
                </div>
            </div>

            <div className={styles.actions}>
                <LargeActionButton color="greyLight" size="compact" type="button" onClick={onDraft}>
                    {t('studio.audio.actions.draft')}
                </LargeActionButton>
                <LargeActionButton color="red" size="compact" type="button" onClick={onPublish}>
                    {t('studio.audio.actions.publish')}
                </LargeActionButton>
            </div>
        </div>
    );
}

export default CreateAudioContentModal;
