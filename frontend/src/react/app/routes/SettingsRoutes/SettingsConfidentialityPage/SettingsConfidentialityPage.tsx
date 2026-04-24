import Switcher from '@components/inputs/Switcher/Switcher';

import SmallActionButton from '@components/buttons/SmallActionButton/SmallActionButton';

import EditIcon from '@assets/svg/edit.svg?react';

import styles from './SettingsConfidentialityPage.module.scss';

import { useTranslation } from 'react-i18next';
import { usePageTitle } from '@hooks/usePageTitle';

function SettingsConfidentialityPage() {
    const { t } = useTranslation();
    const helmet = usePageTitle('Настройки конфиденциальности');

    return (
        <div className={styles.page}>
            {helmet}
            <h1 className={styles.title}>{t('confidentiality.title')}</h1>

            <div className={styles.notificationsSection}>
                <div className={styles.notificationsItem}>
                    <p className={styles.notificationsText}>{t('confidentiality.showEmail')}</p>
                    <Switcher />
                </div>
                <div className={styles.notificationsItem}>
                    <p className={styles.notificationsText}>
                        {t('confidentiality.publicPlaylists')}
                    </p>
                    <Switcher />
                </div>
                <div className={styles.notificationsItem}>
                    <p className={styles.notificationsText}>{t('confidentiality.rssFeeds')}</p>
                    <Switcher />
                </div>
                <div className={styles.notificationsItem}>
                    <p className={styles.notificationsText}>{t('confidentiality.password')}</p>
                    <SmallActionButton icon={EditIcon} className={styles.editButton}>
                        {t('confidentiality.change')}
                    </SmallActionButton>
                </div>
            </div>
        </div>
    );
}

export default SettingsConfidentialityPage;
