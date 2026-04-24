import { Link } from 'react-router';

import Avatar from '@components/lib/Avatar/Avatar';
import { useAuth } from '@/react/context/AuthContext';

import StudioIcon from '@assets/svg/pencil.svg?react';
// import PaintIcon from '@assets/svg/popapsContent/accountPopup/format_paint.svg?react';
import OpenDoorIcon from '@assets/svg/popapsContent/accountPopup/door_open.svg?react';
import LanguageIcon from '@assets/svg/popapsContent/accountPopup/language.svg?react';
import SettingsIcon from '@assets/svg/settings.svg?react';
import ArrowIcon from '@assets/svg/arrows/arrowWithoutTail.svg?react';

import { routerPaths } from '@/react/app/routerPaths';

import { useTranslation } from 'react-i18next';
import i18n from '@/i18n';
import { useState } from 'react';
import clsx from 'clsx';

import styles from './Account.module.scss';

const AccountPopup = () => {
    const { t } = useTranslation();
    const { logout, username } = useAuth();
    const [isLangOpen, setIsLangOpen] = useState(false);

    const changeLanguage = (lang: string) => {
        i18n.changeLanguage(lang);
        setIsLangOpen(false);
    };

    const handleLogout = () => {
        void logout();
    };

    console.log('select language:', i18n.language);

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <Avatar image={''} size={'s41'} />

                <div className={`${styles.title} headline3-small-f`}>
                    {username || t('accountPopup.guest', { defaultValue: 'Гость' })}
                </div>
            </div>
            <div className={`${styles.options} button-medium-f`}>
                {/* <div className={styles.item}>
                    <PaintIcon className={styles.icon} />
                    {t('accountPopup.theme')}
                </div> */}
                <div className={styles.item} onClick={() => setIsLangOpen((prev) => !prev)}>
                    <LanguageIcon className={styles.icon} />
                    {t('accountPopup.language')}
                </div>

                {isLangOpen && (
                    <>
                        <div
                            className={clsx(styles.item, styles.itemNested, {
                                [styles.itemActive]: i18n.language === 'ru',
                            })}
                            onClick={() => changeLanguage('ru')}
                        >
                            <ArrowIcon className={styles.icon} />
                            {t('accountPopup.russian')}
                        </div>

                        <div
                            className={clsx(styles.item, styles.itemNested, {
                                [styles.itemActive]: i18n.language === 'en',
                            })}
                            onClick={() => changeLanguage('en')}
                        >
                            <ArrowIcon className={styles.icon} />
                            {t('accountPopup.english')}
                        </div>
                    </>
                )}

                <Link to={routerPaths.studio.studioHome} className={styles.item}>
                    <StudioIcon className={styles.icon} />
                    {t('accountPopup.studio') || 'Студия'}
                </Link>
                <Link to={routerPaths.settings.account} className={styles.item}>
                    <SettingsIcon className={styles.icon} />
                    {t('accountPopup.settings')}
                </Link>
                <div className={styles.item} onClick={handleLogout}>
                    <OpenDoorIcon className={styles.icon} />
                    {t('accountPopup.logout')}
                </div>
            </div>
        </div>
    );
};

export default AccountPopup;
