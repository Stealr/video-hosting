import { useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { routerPaths } from '@/react/app/routerPaths';
import ContentFrame from '@components/containers/ContentFrame/ContentFrame';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';
import { useCreateVideoFlow } from './hooks/useCreateVideoFlow';
import { useCreateAudioFlow } from './hooks/useCreateAudioFlow';
import styles from './HomeStudioPage.module.scss';
import { useTranslation } from 'react-i18next';

import studio from '@assets/image/studio.png';
import ArrowIcon from '@assets/svg/arrows/arrowBottom.svg?react';
import PencilIcon from '@assets/svg/pencil.svg?react';
import NoteIcon from '@assets/svg/music_note.svg?react';
import ArrowWithoutTailIcon from '@assets/svg/arrows/arrowWithoutTail.svg?react';
import { usePageTitle } from '@hooks/usePageTitle';

function HomeStudioPage() {
    const { openUploadModal } = useCreateVideoFlow();
    const { openUploadModal: openUploadAudioModal } = useCreateAudioFlow();
    const location = useLocation();
    const navigate = useNavigate();

    const { t } = useTranslation();
    const helmet = usePageTitle('Студия');

    useEffect(() => {
        const state = location.state as {
            openVideoUpload?: boolean;
            openAudioUpload?: boolean;
        } | null;
        if (state?.openVideoUpload) {
            openUploadModal();
            navigate(location.pathname, { replace: true, state: {} });
        } else if (state?.openAudioUpload) {
            openUploadAudioModal();
            navigate(location.pathname, { replace: true, state: {} });
        }
    }, [location.state, openUploadModal, openUploadAudioModal, navigate, location.pathname]);

    return (
        <div className={styles.contentFrames}>
            {helmet}
            <ContentFrame className={styles.createFrame}>
                <div>
                    <div className={styles.frameIcon}>
                        <img src={studio} alt="Create Studio" />
                    </div>
                    <div className={styles.createLinks}>
                        <button
                            type="button"
                            onClick={openUploadModal}
                            className={styles.createLink}
                        >
                            <ArrowIcon />
                            {t('homeStudio.uploadVideo')}
                        </button>
                        <Link to={routerPaths.studio.createArticle} className={styles.createLink}>
                            <PencilIcon />
                            {t('homeStudio.writeArticle')}
                        </Link>
                        <button
                            type="button"
                            onClick={openUploadAudioModal}
                            className={styles.createLink}
                        >
                            <NoteIcon />
                            {t('homeStudio.uploadAudio')}
                        </button>
                    </div>
                </div>
            </ContentFrame>
            <ContentFrame>
                <div>
                    <Link to={routerPaths.studio.publications} className={styles.linkHeader}>
                        <h2>{t('homeStudio.content')}</h2>
                        <ArrowWithoutTailIcon />
                    </Link>

                    <div className={styles.stats}>
                        <div className={styles.statItem}>
                            <p className={styles.statLabel}>{t('homeStudio.published')}</p>
                            <div className={styles.statValue}>0</div>
                        </div>
                        <div className={styles.statItem}>
                            <p className={styles.statLabel}>{t('homeStudio.drafts')}</p>
                            <div className={styles.statValue}>0</div>
                        </div>

                        <div className={styles.statItem}>
                            <p className={styles.statLabel}>{t('homeStudio.moderation')}</p>
                            <div className={styles.statValue}>0</div>
                        </div>
                    </div>
                </div>
            </ContentFrame>
            <ContentFrame>
                <div>
                    <Link to={routerPaths.studio.statistics} className={styles.linkHeader}>
                        <h2>{t('homeStudio.statistics')}</h2>
                        <ArrowWithoutTailIcon />
                    </Link>

                    <div className={styles.stats}>
                        <div className={styles.statItem}>
                            <p className={styles.statLabel}>{t('homeStudio.views')}</p>
                            <div className={styles.statValue}>0</div>
                        </div>
                        <div className={styles.statItem}>
                            <p className={styles.statLabel}>{t('homeStudio.likes')}</p>
                            <div className={styles.statValue}>0</div>
                        </div>

                        <div className={styles.statItem}>
                            <p className={styles.statLabel}>{t('homeStudio.subscribers')}</p>
                            <div className={styles.statValue}>0</div>
                        </div>
                    </div>
                </div>
            </ContentFrame>
            <ContentFrame>
                <div className={styles.monetizationHeader}>
                    <h2>{t('homeStudio.monetization')}</h2>
                    <p className={styles.betaVersion}>* {t('homeStudio.betaVersion')}</p>
                </div>
                <LargeActionButton color="red" size="compact">
                    {t('homeStudio.connect')}
                </LargeActionButton>
            </ContentFrame>
        </div>
    );
}

export default HomeStudioPage;
