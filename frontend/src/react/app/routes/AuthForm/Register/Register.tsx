import { useForm, type SubmitHandler } from 'react-hook-form';
import { Link } from 'react-router-dom';
import AuthBox from '../components/AuthBox/AuthBox';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';
import Input from '@components/inputs/FormInput/FormInput';
import Checkbox from '@components/inputs/Checkbox/Checkbox';
import { useTranslation } from 'react-i18next';
import { usePageTitle } from '@hooks/usePageTitle';
import { useAuth } from '@/react/context/AuthContext';
import { useState } from 'react';

interface IFormData {
    name: string;
    email: string;
    password: string;
    conf_password: string;
    terms: boolean;
}

function Register() {
    const {
        register,
        handleSubmit,
    } = useForm<IFormData>();

    const { register: registerUser } = useAuth();
    const [errorMessage, setErrorMessage] = useState<string>('');

    const onSubmit: SubmitHandler<IFormData> = async (data) => {
        setErrorMessage('');

        const result = await registerUser({
            name: data.name,
            email: data.email,
            password: data.password,
            password_confirmation: data.conf_password,
        });

        if (result.success) {
            window.location.href = '/';
        } else {
            setErrorMessage(result.message);
        }
    };

    const { t } = useTranslation();
    const helmet = usePageTitle('Регистрация');

    return (
        <div className="register">
            {helmet}

            <AuthBox title={t('register.title')}>
                <form onSubmit={handleSubmit(onSubmit)}>
                    {errorMessage && (
                        <div style={{ color: 'red', marginBottom: '10px' }}>
                            {errorMessage}
                        </div>
                    )}
                    <Input
                        variant={'commonV'}
                        label={'name'}
                        placeholder={t('register.usernamePlaceholder')}
                        register={register}
                        validationRules={{
                            required: t('register.required'),
                        }}
                    />
                    <Input
                        variant={'commonV'}
                        label={'email'}
                        placeholder={t('register.emailPlaceholder')}
                        register={register}
                        validationRules={{
                            required: t('register.required'),
                        }}
                    />
                    <Input
                        variant={'commonV'}
                        label={'password'}
                        placeholder={t('register.passwordPlaceholder')}
                        register={register}
                        validationRules={{
                            required: t('register.required'),
                        }}
                        type={'password'}
                    />
                    <Input
                        variant={'commonV'}
                        label={'conf_password'}
                        placeholder={t('register.confirmPasswordPlaceholder')}
                        register={register}
                        validationRules={{
                            required: t('register.required'),
                        }}
                        type={'password'}
                    />
                    <Checkbox
                        label="terms"
                        register={register}
                        validationRules={{
                            required: t('register.termsRequired'),
                        }}
                    >
                        {t('register.termsText')}{' '}
                        {<Link to={'test'}>{t('register.personalData')}</Link>}{' '}
                        {t('register.andText')}{' '}
                        {<Link to={'test'}> {t('register.userAgreement')}</Link>}
                    </Checkbox>
                    <div style={{ marginTop: '0.8rem' }}>
                        <LargeActionButton size="full-width" color="red">
                            {t('register.title')}
                        </LargeActionButton>
                    </div>
                </form>
            </AuthBox>
        </div>
    );
}

export default Register;
