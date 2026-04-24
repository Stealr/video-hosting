import { useCallback, createElement } from 'react';
import { useForm, FormProvider } from 'react-hook-form';
import { useModal } from '@hooks/useModal';
import UploadFilesContentModal from '@components/ui/Popups/Modal/modalContent/UploadFilesContentModal/UploadFilesContentModal';
import CreateAudioContentModal, {
    type CreateAudioFormValues,
} from '../components/CreateAudioContentModal/CreateAudioContentModal';
import { useTranslation } from 'react-i18next';
import { useMediaUpload } from './useMediaUpload';

export const useCreateAudioFlow = () => {
    const { t } = useTranslation();
    const { openModal, closeModal } = useModal();
    const upload = useMediaUpload();

    const methods = useForm<CreateAudioFormValues>({
        defaultValues: {
            title: '',
            description: '',
        },
        mode: 'onBlur',
    });

    const handleDraft = useCallback(() => {
        const { title, description } = methods.getValues();
        upload.saveDraft(title, description, 'audio');
        closeModal();
    }, [methods, closeModal, upload]);

    const handlePublish = useCallback(() => {
        methods.handleSubmit(async (data) => {
            await upload.publish(data.title, data.description, 'audio');
            closeModal();
        })();
    }, [methods, closeModal, upload]);

    const openStepTwoModal = useCallback(
        (file: File) => {
            upload.startUpload(file);

            openModal(
                createElement(
                    FormProvider,
                    { ...methods },
                    createElement(CreateAudioContentModal, {
                        onDraft: handleDraft,
                        onPublish: handlePublish,
                        upload,
                        file,
                    }),
                ),
                'large',
                t('studio.audio.modalCreateTitle'),
            );
        },
        [methods, openModal, handleDraft, handlePublish, t, upload],
    );

    const openUploadModal = useCallback(() => {
        openModal(
            createElement(UploadFilesContentModal, {
                onFileSelected: openStepTwoModal,
                accept: 'audio/*',
            }),
            'medium',
            t('studio.audio.modalUploadTitle'),
        );
    }, [openModal, openStepTwoModal, t]);

    return { openUploadModal };
};
