import { useForm, type SubmitHandler } from 'react-hook-form';
import AuthBox from '../components/AuthBox/AuthBox';
import Input from '@components/inputs/FormInput/FormInput';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';
import { useTranslation } from 'react-i18next';
import { usePageTitle } from '@hooks/usePageTitle';

interface IFormData {
    password: string;
    conf_password: string;
}

function PasswordReset() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<IFormData>();

    const { t } = useTranslation();
    const helmet = usePageTitle('Смена пароля');

    const onSubmit: SubmitHandler<IFormData> = (data) => {
        console.log(data);
    };

    return (
        <div className="password-recovery">
            {helmet}
            <AuthBox title={t('auth.passwordReset.title')}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    <Input
                        variant={'commonV'}
                        label={'password'}
                        placeholder={t('auth.passwordReset.password.placeholder')}
                        register={register}
                        validationRules={{
                            required: t('auth.passwordReset.password.required'),
                        }}
                        type={'password'}
                    />
                    <Input
                        variant={'commonV'}
                        label={'conf_password'}
                        placeholder={t('auth.passwordReset.confirmPassword.placeholder')}
                        register={register}
                        validationRules={{
                            required: t('auth.passwordReset.confirmPassword.required'),
                        }}
                        type={'password'}
                    />
                    <div style={{ marginTop: '0.8rem' }}>
                        <LargeActionButton size="full-width" color="red">
                            {t('auth.passwordReset.submit')}
                        </LargeActionButton>
                    </div>
                </form>
            </AuthBox>
        </div>
    );
}

export default PasswordReset;
