import { useForm, type SubmitHandler, FormProvider } from 'react-hook-form';
import FormField from '@components/containers/FormField/FormField';
import FormInput from '@components/inputs/FormInput/FormInput';
import TextArea from '@components/inputs/TextArea/TextArea';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';
import DragDropZone from '@components/inputs/DragDropZone/DragDropZone';
import TextEditor from '@components/inputs/TextEditor/TextEditor';
import { useModal } from '@hooks/useModal';
import Step2ContentModal from './components/Step2ContentModal/Step2ContentModal';
import { useTranslation } from 'react-i18next';

import styles from './CreateArticlePage.module.scss';

import PhotoIcon from '@assets/svg/photo.svg?react';
import { usePageTitle } from '@hooks/usePageTitle';

type CreateArticleForm = {
    title: string;
    description: string;
    playlist: string;
    access: string;
    content?: string;
    preview?: File;
};

function CreateArticlePage() {
    const { openModal, closeModal } = useModal();

    const { t } = useTranslation();
    const helmet = usePageTitle('Создание статьи');

    const methods = useForm<CreateArticleForm>({
        defaultValues: {
            title: '',
            description: '',
            playlist: '',
            access: 'public',
        },
        mode: 'onBlur',
    });

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = methods;

    const onSubmit: SubmitHandler<CreateArticleForm> = (data) => {
        console.log('Create article form:', data);
        // отправка на сервер
    };

    const handleNextStep = () => {
        // валидация
        const isValid = methods.getValues('title') && methods.getValues('description');

        if (!isValid) {
            alert(t('createArticle.fillRequired'));
            return;
        }

        openModal(
            <FormProvider {...methods}>
                <Step2ContentModal
                    onDraftClick={() => {
                        const data = methods.getValues();
                        console.log('Сохранение в черновики:', data);
                        closeModal();
                    }}
                    onPublishClick={handleSubmit(onSubmit)}
                />
            </FormProvider>,
            'large',
            t('createArticle.uploadArticle')
        );
    };

    const handleFileSelect = (file: File) => {
        console.log('Selected file:', file);
        console.log('File:', file.name, file.type, file.size);
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
            {helmet}
            <div className={styles.formFields}>
                <div className={styles.leftColumn}>
                    <FormField title={t('createArticle.title')} bottomOffset="2.4rem">
                        <FormInput<CreateArticleForm>
                            variant="commonV"
                            label="title"
                            register={register}
                            validationRules={{ required: t('createArticle.requiredField') }}
                            placeholder={t('createArticle.titlePlaceholder')}
                            aria-invalid={!!errors.title}
                        />
                    </FormField>
                    <FormField title={t('createArticle.description')} bottomOffset="2.4rem">
                        <TextArea
                            {...register('description', {
                                required: t('createArticle.requiredField'),
                            })}
                            placeholder={t('createArticle.descriptionPlaceholder')}
                            aria-invalid={!!errors.description}
                        />
                    </FormField>
                </div>

                <div className={styles.rightColumn}>
                    <FormField title={t('createArticle.preview')} bottomOffset="2.4rem">
                        <DragDropZone
                            aspectRatio="article"
                            onFilesSelected={handleFileSelect}
                            icon={<PhotoIcon />}
                            hintText={t('createArticle.previewHint')}
                            hintLocation="bottom"
                        />
                    </FormField>
                </div>
            </div>

            <div className={styles.textEditorContainer}>
                <TextEditor />
            </div>

            <div className={styles.actions}>
                <LargeActionButton
                    color="red"
                    size="compact"
                    type="button"
                    onClick={handleNextStep}
                >
                    {t('createArticle.next')}
                </LargeActionButton>
            </div>
        </form>
    );
}

export default CreateArticlePage;
