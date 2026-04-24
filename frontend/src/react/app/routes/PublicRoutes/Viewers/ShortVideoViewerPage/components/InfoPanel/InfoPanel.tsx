import Avatar from '@components/lib/Avatar/Avatar';
import LargeActionButton from '@components/buttons/LargeActionButton/LargeActionButton';
import SmallActionButton from '@components/buttons/SmallActionButton/SmallActionButton';
import styles from './InfoPanel.module.scss';
import { useTranslation } from 'react-i18next';
import clsx from 'clsx';

interface InfoPanelProps {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    shortData: any;
    mobile?: boolean;
}

function InfoPanel({ shortData, mobile }: InfoPanelProps) {
    const { t } = useTranslation();
    return (
        <div className={clsx(styles.infoColumn, { [styles.mobile]: mobile })}>
            <div className={styles.channelRow}>
                <div className={styles.channelInfo}>
                    <Avatar size={mobile ? 's24' : 's48'} image={shortData.author.avatarUrl} />
                    <h3 className={styles.channelTitle}>{shortData.author.name}</h3>
                </div>

                {mobile ? (
                    <SmallActionButton className={styles.subscribeButton}>
                        {t('infoPanel.subscribe')}
                    </SmallActionButton>
                ) : (
                    <LargeActionButton color="red" size="compact">
                        {t('infoPanel.subscribe')}
                    </LargeActionButton>
                )}
            </div>

            <div>
                <h3 className={styles.videoTitle}>{shortData.title}</h3>
                {!mobile && <p className={styles.description}>{shortData.description}</p>}
            </div>
        </div>
    );
}

export default InfoPanel;
