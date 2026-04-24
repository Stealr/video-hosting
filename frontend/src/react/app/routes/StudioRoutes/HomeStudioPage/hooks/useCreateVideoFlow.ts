import { useCallback, createElement, useEffect, type ReactElement } from 'react';
import { useForm, FormProvider, type FieldValues, type UseFormReturn } from 'react-hook-form';
import { useModal } from '@hooks/useModal';
import UploadFilesContentModal from '@components/ui/Popups/Modal/modalContent/UploadFilesContentModal/UploadFilesContentModal';
import CreateVideoContentModal, {
    type CreateVideoFormValues,
} from '../components/CreateVideoContentModal/CreateVideoContentModal';
import { useTranslation } from 'react-i18next';
import type { MediaType } from '@/react/services/api/studio';
import { useStudioMediaUpload } from '@/react/context/StudioMediaUploadContext';

const FormProviderCompat = FormProvider as unknown as (
    props: UseFormReturn<FieldValues>,
) => ReactElement;

function CreateVideoStepTwo({
    file,
    onClose,
    methods,
}: {
    file: File;
    onClose: () => void;
    methods: UseFormReturn<CreateVideoFormValues>;
}) {
    const upload = useStudioMediaUpload();
    const { startUpload, saveDraft, publish: publishFn, notifyVideoStepClosed } = upload;

    useEffect(() => {
        startUpload(file);
        return () => {
            const { title } = methods.getValues();
            notifyVideoStepClosed({ title: title ?? '', fileName: file.name });
        };
    }, [file, methods, notifyVideoStepClosed, startUpload]);

    const handleDraft = useCallback(() => {
        const { title, description, type } = methods.getValues();
        saveDraft(title, description, type as MediaType);
        onClose();
    }, [methods, onClose, saveDraft]);

    const handlePublish = useCallback(() => {
        methods.handleSubmit(async (data) => {
            await publishFn(data.title, data.description, data.type as MediaType);
            onClose();
        })();
    }, [methods, onClose, publishFn]);

    return createElement(CreateVideoContentModal, {
        onDraft: handleDraft,
        onPublish: handlePublish,
        upload,
        file,
    });
}

export const useCreateVideoFlow = () => {
    const { t } = useTranslation();
    const { openModal, closeModal } = useModal();

    const methods = useForm<CreateVideoFormValues>({
        defaultValues: {
            title: '',
            description: '',
            type: 'video',
        },
        mode: 'onBlur',
    });

    const openStepTwoModal = useCallback(
        (file: File) => {
            methods.setValue('file', file, { shouldDirty: true });

            openModal(
                createElement(
                    FormProviderCompat,
                    methods as unknown as UseFormReturn<FieldValues>,
                    createElement(CreateVideoStepTwo, { file, onClose: closeModal, methods }),
                ),
                'large',
                t('studio.createVideo.title'),
            );
        },
        [methods, openModal, closeModal, t],
    );

    const openUploadModal = useCallback(() => {
        openModal(
            createElement(UploadFilesContentModal, {
                onFileSelected: openStepTwoModal,
                accept: 'video/*,audio/*',
            }),
            'medium',
            t('studio.uploadFile.title'),
        );
    }, [openModal, openStepTwoModal, t]);

    return { openUploadModal };
};
