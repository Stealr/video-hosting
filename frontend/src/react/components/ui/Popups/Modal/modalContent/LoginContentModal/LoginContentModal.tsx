import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useAuth } from '@/react/context/AuthContext';
import { useModal } from '@hooks/useModal';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';

import { routerPaths } from '@/react/app/routerPaths';

import Checkbox from '@components/inputs/Checkbox/Checkbox';
import Input from '@components/inputs/FormInput/FormInput';

import styles from './login_content.module.scss';

interface IFormData {
    username: string;
    password: string;
    terms: boolean;
}

function LoginContentModal() {
    const {
        register,
        handleSubmit,
    } = useForm<IFormData>();

    const { login } = useAuth();
    const { closeModal } = useModal();
    const { t } = useTranslation();

    const [errorMessage, setErrorMessage] = useState<string>('');
    const [isLoading, setIsLoading] = useState(false);

    const onSubmit: SubmitHandler<IFormData> = async (data) => {
        setIsLoading(true);
        setErrorMessage('');

        const result = await login(data.username, data.password);

        setIsLoading(false);

        if (result.success) {
            closeModal();
            window.location.reload();
        } else {
            setErrorMessage(result.message);
        }
    };

    return (
        <div className={styles.loginContent}>
            <h2 className={styles.title}>{t('login.title')}</h2>
            <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
                {errorMessage && (
                    <div className={styles.errorMessage} style={{ color: 'red', marginBottom: '10px' }}>
                        {errorMessage}
                    </div>
                )}
                <Input
                    variant={'loginModalV'}
                    label={'username'}
                    placeholder={t('login.usernamePlaceholder', { defaultValue: 'Email' })}
                    register={register}
                    validationRules={{
                        required: t('login.required'),
                    }}
                />
                <Input
                    variant={'loginModalV'}
                    label={'password'}
                    placeholder={t('login.passwordPlaceholder')}
                    register={register}
                    validationRules={{
                        required: t('login.required'),
                    }}
                    type={'password'}
                />
                <Checkbox label="terms" register={register}>
                    {t('login.rememberMe')}
                </Checkbox>

                <div className={styles.btns}>
                    <Link to={routerPaths.register} className={styles.regBtn}>
                        <LargeActionButton size="full-width" color="greyLight" type={'button'}>
                            {t('login.registerButton')}
                        </LargeActionButton>
                    </Link>
                    <div className={styles.loginBtn}>
                        <LargeActionButton 
                            size="full-width" 
                            color="red" 
                            type={'submit'}
                            disabled={isLoading}
                        >
                            {isLoading ? t('login.loading', { defaultValue: 'Загрузка...' }) : t('login.loginButton')}
                        </LargeActionButton>
                    </div>
                </div>
            </form>
            <div className={styles.forgetPass}>
                <Link to={routerPaths.passwordRecovery}>{t('login.forgotPassword')}</Link>
            </div>
        </div>
    );
}

export default LoginContentModal;
