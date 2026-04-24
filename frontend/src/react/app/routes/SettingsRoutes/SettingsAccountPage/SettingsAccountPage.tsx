import { useState } from 'react';

import SmallActionButton from '@components/buttons/SmallActionButton/SmallActionButton';
import Avatar from '@components/lib/Avatar/Avatar';
import FormField from '@components/containers/FormField/FormField';
import TextArea from '@components/inputs/TextArea/TextArea';
import Input from './components/Input/Input';
import Select from '@components/inputs/Select/Select';
import UploadFilesContentModal from '@components/ui/Popups/Modal/modalContent/UploadFilesContentModal/UploadFilesContentModal';
import Switcher from '@components/inputs/Switcher/Switcher';
import CopyButton from './components/CopyButton/CopyButton';
import PlusButton from './components/PlusButton/PlusButton';

import EditIcon from '@assets/svg/edit.svg?react';

import { useModal } from '@hooks/useModal';
import { useTranslation } from 'react-i18next';

import styles from './SettingsAccountPage.module.scss';
import { usePageTitle } from '@hooks/usePageTitle';

function SettingsAccountPage() {
    const { openModal } = useModal();
    const [username, setUsername] = useState('');
    const [url, setUrl] = useState('');
    const [email, setEmail] = useState('');
    const [socials, setSocials] = useState<string[]>([]);
    const [selectedSocial, setSelectedSocial] = useState<{ value: string; label: string } | null>(
        null
    );
    const [socialLink, setSocialLink] = useState('');

    const { t } = useTranslation();
    const helmet = usePageTitle('Настройки профиля');

    const socialOptions = [
        { value: 'facebook', label: 'Facebook' },
        { value: 'twitter', label: 'Twitter' },
        { value: 'instagram', label: 'Instagram' },
    ];

    const handleAddSocial = () => {
        if (selectedSocial && socialLink.trim()) {
            setSocials([...socials, `${selectedSocial.label}: ${socialLink.trim()}`]);
            setSelectedSocial(null);
            setSocialLink('');
        }
    };

    const handleClickEditBtn = () => {
        openModal(<UploadFilesContentModal />, 'medium', t('settings.uploadImage'));
    };

    return (
        <div className={styles.page}>
            {helmet}
            <h1 className={styles.title}>{t('settings.profileSettings')}</h1>

            <FormField title={t('settings.profilePhoto')} bottomOffset="3.2rem">
                <div className={styles.photoSection}>
                    <div className={styles.photoPreview}>
                        <Avatar image="https://picsum.photos/200/300?random=10" size="s124" />
                    </div>
                    <div className={styles.photoRight}>
                        <p className={styles.photoHint}>{t('settings.profilePhotoHint')}</p>
                        <SmallActionButton
                            icon={EditIcon}
                            className={styles.editButton}
                            onClick={handleClickEditBtn}
                        >
                            {t('settings.edit')}
                        </SmallActionButton>
                    </div>
                </div>
            </FormField>

            <FormField title={t('settings.profileBanner')} bottomOffset="3.2rem">
                <div className={styles.photoSection}>
                    <div className={styles.photoPreview}>
                        <div className={styles.photoBanner}>
                            <img src="https://picsum.photos/2000/900" alt="" />
                        </div>
                    </div>
                    <div className={styles.photoRight}>
                        <p className={styles.photoHint}>{t('settings.profileBannerHint')}</p>
                        <SmallActionButton
                            icon={EditIcon}
                            className={styles.editButton}
                            onClick={handleClickEditBtn}
                        >
                            {t('settings.edit')}
                        </SmallActionButton>
                    </div>
                </div>
            </FormField>

            <FormField title={t('settings.username')} bottomOffset="2.4rem">
                <div className={styles.inputWithCopy}>
                    <Input
                        placeholder={t('settings.usernamePlaceholder')}
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                    <CopyButton valueToCopy={username} />
                </div>
            </FormField>

            <FormField title={t('settings.url')} bottomOffset="2.4rem">
                <div className={styles.inputWithCopy}>
                    <Input
                        placeholder={t('settings.urlPlaceholder')}
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                    />
                    <CopyButton valueToCopy={url} />
                </div>
            </FormField>

            <FormField title={t('settings.email')} bottomOffset="3.2rem">
                <div className={styles.inputWithCopy}>
                    <Input
                        type="email"
                        placeholder={t('settings.emailPlaceholder')}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />
                    <CopyButton valueToCopy={email} />
                </div>
            </FormField>

            <FormField title={t('settings.description')} bottomOffset="3.2rem">
                <TextArea placeholder={t('settings.descriptionPlaceholder')} />
            </FormField>

            <FormField title={t('settings.socials')} bottomOffset="3.2rem">
                <div className={styles.socialAdd}>
                    <div className={styles.socialSelect}>
                        <Select
                            options={socialOptions}
                            value={selectedSocial}
                            onChange={setSelectedSocial}
                        />
                    </div>
                    <Input
                        placeholder={t('settings.socialLinkPlaceholder')}
                        value={socialLink}
                        onChange={(e) => setSocialLink(e.target.value)}
                    />
                    <CopyButton valueToCopy={socials.join('\n')} />
                    <PlusButton onClick={handleAddSocial} />
                </div>

                <div className={styles.socialTags}>
                    {socials.map((social, index) => (
                        <div key={index} className={styles.socialTag}>
                            {social}
                        </div>
                    ))}
                </div>
            </FormField>

            <hr className={styles.socialDivider} />

            <div className={styles.notificationsSection}>
                <div className={styles.notificationsItem}>
                    <p className={styles.notificationsText}>{t('settings.notifyBloggers')}</p>
                    <Switcher />
                </div>
                <div className={styles.notificationsItem}>
                    <p className={styles.notificationsText}>{t('settings.notifyBloggers')}</p>
                    <Switcher />
                </div>
            </div>
        </div>
    );
}

export default SettingsAccountPage;
