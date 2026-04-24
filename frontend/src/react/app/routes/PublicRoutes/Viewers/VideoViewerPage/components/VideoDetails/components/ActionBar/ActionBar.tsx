import ShareContentModal from '@components/ui/Popups/Modal/modalContent/ShareContentModal/ShareContentModal';
import InteractionBtn from '@components/buttons/InteractionBtn/InteractionBtn';
import { useModal } from '@hooks/useModal';
import styles from './ActionBar.module.scss';

import LikeIcon from '@assets/svg/favorite.svg?react';
import DislikeIcon from '@assets/svg/dislike.svg?react';
import ShareIcon from '@assets/svg/share.svg?react';
import Playlist from '@assets/svg/playlist.svg?react';

import { useTranslation } from 'react-i18next';

type ActionBarProps = {
    likes: number;
    dislikes: number;
    myReaction?: 'like' | 'dislike' | null;
    onLike?: () => void;
    onDislike?: () => void;
    disabled?: boolean;
};

function ActionBar({ likes, dislikes, onLike, onDislike, disabled }: ActionBarProps) {
    const { openModal } = useModal();

    const { t } = useTranslation();

    const handleClickShareBtn = () => {
        openModal(<ShareContentModal />, 'small');
    };

    return (
        <div className={styles.actionBar}>
            <InteractionBtn
                icon={<LikeIcon />}
                title={t('actionBar.like')}
                text={likes.toString()}
                textDir="hor"
                onClick={onLike}
                disabled={disabled}
            />
            <InteractionBtn
                icon={<DislikeIcon />}
                title={t('actionBar.dislike')}
                text={dislikes.toString()}
                textDir="hor"
                onClick={onDislike}
                disabled={disabled}
            />
            <InteractionBtn
                icon={<ShareIcon />}
                title={t('actionBar.share')}
                text={t('actionBar.share')}
                textDir="hor"
                onClick={handleClickShareBtn}
            />
            <InteractionBtn
                icon={<Playlist />}
                title={t('actionBar.save')}
                text={t('actionBar.save')}
                textDir="hor"
            />
        </div>
    );
}

export default ActionBar;
