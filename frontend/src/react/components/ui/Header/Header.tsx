import { lazy, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';
import MobileSearchBtn from './components/MobileSearchBtn/MobileSearchBtn';
import Search from './components/SearchInput/SearchInput';
import MenuButton from '@components/buttons/MenuButton/MenuButton';
import type { MenuOption } from '@components/ui/Popups/Popover/popoverContent/MenuOptionsContent/MenuOptionsContent';
import { useTranslation } from 'react-i18next';

const NotificationsContent = lazy(
    () =>
        import(
            '@components/ui/Popups/Popover/popoverContent/notifications/NotificationsContent.tsx'
        )
);
const AccountPopup = lazy(
    () => import('@components/ui/Popups/Popover/popoverContent/account/Account')
);
const LoginContentModal = lazy(
    () => import('@components/ui/Popups/Modal/modalContent/LoginContentModal/LoginContentModal')
);

import { useModal } from '@hooks/useModal';

import styles from './header.module.scss';

// import LogoLight from '@assets/svg/header/logo_light2.svg?react';
import LogoDark from '@assets/svg/header/logo_dark.svg?react';
import Bell from '@assets/svg/bell.svg?react';
import Person from '@assets/svg/header/person.svg?react';
import PlusIcon from '@assets/svg/plus.svg?react';
import VideocamIcon from '@assets/svg/popapsContent/createContentPopup/videocam.svg?react';
import ArticleIcon from '@assets/svg/popapsContent/createContentPopup/article.svg?react';
import MusicNoteIcon from '@assets/svg/popapsContent/createContentPopup/music_note.svg?react';
import ArrowBackIcon from '@assets/svg/arrows/arrowBottom.svg?react';
import { routerPaths } from '@/react/app/routerPaths';

function Header({ isAuth }: { isAuth: boolean }) {
    const [searchMode, setSearchMode] = useState<'default' | 'naomi'>('default');
    const [isMobileSearchOpen, setIsMobileSearchOpen] = useState(false);
    const navigate = useNavigate();
    const { t } = useTranslation();

    const { openModal } = useModal();

    const CREATE_OPTIONS: MenuOption[] = [
        {
            label: t('header.createOptions.addVideo'),
            value: 'add_video',
            icon: VideocamIcon,
        },
        {
            label: t('header.createOptions.addArticle'),
            value: 'add_article',
            icon: ArticleIcon,
        },
        {
            label: t('header.createOptions.addAudio'),
            value: 'add_audio',
            icon: MusicNoteIcon,
        },
    ];

    const openLoginModal = () => {
        openModal(<LoginContentModal />, 'small');
    };

    const handleCreateOption = (option: MenuOption) => {
        if (option.value === 'add_video') {
            navigate(routerPaths.studio.studioHome, { state: { openVideoUpload: true } });
        } else if (option.value === 'add_article') {
            navigate(routerPaths.studio.createArticle);
        } else if (option.value === 'add_audio') {
            navigate(routerPaths.studio.studioHome, { state: { openAudioUpload: true } });
        }
    };

    const handleCloseMobileSearch = () => {
        setIsMobileSearchOpen(false);
        setSearchMode('default');
    };

    return (
        <header className={styles.header}>
            <div className={styles.top}>
                {!isMobileSearchOpen ? (
                    <>
                        <Link to={routerPaths.home}>
                            <LogoDark />
                        </Link>

                        <div className={styles.searchContainer}>
                            <Search mode={searchMode} onModeChange={setSearchMode} />
                        </div>

                        {isAuth ? (
                            <div className={styles.userMenu}>
                                <div className={styles.mobileSearchBtn}>
                                    <MobileSearchBtn onClick={() => setIsMobileSearchOpen(true)} />
                                </div>

                                <MenuButton
                                    icon={PlusIcon}
                                    menuOptions={CREATE_OPTIONS}
                                    onOptionClick={handleCreateOption}
                                    placement="bottom-end"
                                >
                                    {t('header.create')}
                                </MenuButton>

                                <div className={styles.notificationsBtn}>
                                    <MenuButton
                                        icon={Bell}
                                        menuContent={<NotificationsContent />}
                                        placement="bottom-end"
                                        variant="icon"
                                    />
                                </div>

                                <MenuButton
                                    icon={Person}
                                    menuContent={<AccountPopup />}
                                    placement="bottom-end"
                                    variant="icon"
                                />
                            </div>
                        ) : (
                            <>
                                <div className={styles.userMenu}>
                                    <LargeActionButton
                                        onClick={openLoginModal}
                                        size="compact"
                                        color="red"
                                        borderRadius="border50"
                                    >
                                        {t('header.login')}
                                    </LargeActionButton>

                                    <div className={styles.mobileSearchBtn}>
                                        <MobileSearchBtn
                                            onClick={() => setIsMobileSearchOpen(true)}
                                        />
                                    </div>
                                </div>
                            </>
                        )}
                    </>
                ) : (
                    <div className={styles.mobileSearchWrapper}>
                        <button
                            className={styles.backButton}
                            onClick={handleCloseMobileSearch}
                            aria-label={t('common.back', { defaultValue: 'Back' })}
                        >
                            <ArrowBackIcon />
                        </button>
                        <Search mode={searchMode} onModeChange={setSearchMode} />
                    </div>
                )}
            </div>
        </header>
    );
}

export default Header;
