import { PlayIcon, PauseIcon } from '@vidstack/react/icons';
import './CenterPlayPauseOverlay.scss';

interface CenterPlayPauseOverlayProps {
    showCenterIcon: boolean;
    lastAction: 'play' | 'pause' | null;
}

export const CenterPlayPauseOverlay = ({ showCenterIcon, lastAction }: CenterPlayPauseOverlayProps) => {
    if (!showCenterIcon) return null;

    return (
        <div className="vds-center-icon-wrapper">
            {lastAction === 'play' ? (
                <PlayIcon className="vds-center-icon vds-center-play-icon" />
            ) : (
                <PauseIcon className="vds-center-icon vds-center-pause-icon" />
            )}
        </div>
    );
};
