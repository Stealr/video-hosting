import { useFormContext } from 'react-hook-form';
import FormField from '@components/containers/FormField/FormField';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';
import RadioButton from '@components/inputs/RadioButton/RadioButton';
import { useModal } from '@hooks/useModal';
import styles from './Step2ContentModal.module.scss';
import { useTranslation } from 'react-i18next';

function Step2ContentModal({onDraftClick, onPublishClick}: {onDraftClick?: () => void; onPublishClick?: () => void;}) {
    const { register } = useFormContext();
    const { closeModal } = useModal();
    const { t } = useTranslation();

    return (
        <div className={styles.step2ContentModal}>
            <FormField bottomOffset="2.4rem" title={t('createArticle.step2.playlist.title')} className={styles.radioBtns}>
                <RadioButton 
                    {...register('playlist')}
                    value="option1"
                >
                    Плейлист 1
                </RadioButton>
                <RadioButton 
                    {...register('playlist')}
                    value="option2"
                >
                    Плейлист 2
                </RadioButton>
            </FormField>

            <FormField bottomOffset="2.4rem" title={t('createArticle.step2.access.title')} className={styles.radioBtns}>
                <RadioButton 
                    {...register('access')}
                    value="public"
                >
                    {t('createArticle.step2.access.public')}
                </RadioButton>
                <RadioButton 
                    {...register('access')}
                    value="private"
                >
                    {t('createArticle.step2.access.private')}
                </RadioButton>
            </FormField>

            <div className={styles.actions}>
                <LargeActionButton 
                    color="greyLight" 
                    size="compact" 
                    onClick={() => {
                        onDraftClick?.();
                        closeModal();
                    }}
                >
                    {t('createArticle.step2.actions.draft')}
                </LargeActionButton>
                <LargeActionButton 
                    color="red" 
                    size="compact" 
                    onClick={() => {
                        onPublishClick?.();
                        closeModal();
                    }}
                >
                    {t('createArticle.step2.actions.publish')}
                </LargeActionButton>
            </div>
        </div>
    );
}

export default Step2ContentModal;
