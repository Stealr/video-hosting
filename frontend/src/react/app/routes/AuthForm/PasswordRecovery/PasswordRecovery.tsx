import { useForm, type SubmitHandler } from 'react-hook-form';
import AuthBox from '../components/AuthBox/AuthBox';
import Input from '@components/inputs/FormInput/FormInput';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';
import { useTranslation } from 'react-i18next';
import { usePageTitle } from '@hooks/usePageTitle';

interface IFormData {
    email: string;
}

function PasswordRecovery() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<IFormData>();

    const onSubmit: SubmitHandler<IFormData> = (data) => console.log(data);

    const { t } = useTranslation();
    const helmet = usePageTitle('Сброс пароля');

    return (
        <div className="password-recovery">
            {helmet}
            <AuthBox title={t('passwordRecovery.title')} info={t('passwordRecovery.info')}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Input
                        variant={'commonV'}
                        label={'email'}
                        placeholder={t('passwordRecovery.emailPlaceholder')}
                        register={register}
                        validationRules={{
                            required: t('passwordRecovery.emailRequired'),
                        }}
                    />
                    <div style={{ marginTop: '0.8rem' }}>
                        <LargeActionButton size="full-width" color="red" borderRadius="border16">
                            {t('passwordRecovery.sendButton')}
                        </LargeActionButton>
                    </div>
                </form>
            </AuthBox>
        </div>
    );
}

export default PasswordRecovery;
