// import FormInput from '@components/inputs/FormInput/FormInput';
import styles from './ShareContentModal.module.scss';
import { useTranslation } from 'react-i18next';

function ShareContentModal() {
    const { t } = useTranslation();
    return (
        <div className={styles.shareModal}>
            <h2>{t('shareContentModal.title')}</h2>

            <div>
                {/* <FormInput
                    variant={'loginModalV'}
                    label={t('shareContentModal.emailLabel')}
                    placeholder={t('shareContentModal.emailPlaceholder')}
                /> */}
            </div>

            <div>
                тут слайдер из соц сетей
            </div>
        </div>
    );
}

export default ShareContentModal;
