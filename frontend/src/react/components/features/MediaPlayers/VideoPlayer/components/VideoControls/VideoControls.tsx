import type { MediaPlayerInstance } from '@vidstack/react';
import {
    FullscreenButton,
    PlayButton,
    MuteButton,
    VolumeSlider,
    Time,
    Controls,
    CaptionButton,
} from '@vidstack/react';
import {
    PlayIcon,
    PauseIcon,
    MuteIcon,
    VolumeHighIcon,
    VolumeLowIcon,
    FullscreenIcon,
    FullscreenExitIcon,
    ClosedCaptionsIcon,
    ClosedCaptionsOnIcon,
} from '@vidstack/react/icons';

import { CustomSettingsMenu } from '../CustomSettingsMenu/CustomSettingsMenu';
import { PlayerTimeSlider } from '../../../components/PlayerTimeSlider';
import useWindowWidth from '@hooks/useWindowWidth';
import { mobileResolutionWidth } from '@/react/const/vars';

interface VideoControlsProps {
    triggerCenterIcon: (action: 'play' | 'pause') => void;
    playerRef: React.RefObject<MediaPlayerInstance | null>;
}

export const VideoControls = ({ triggerCenterIcon, playerRef }: VideoControlsProps) => {
    const isMobile = useWindowWidth() <= mobileResolutionWidth;

    return (
        <Controls.Root className="vds-controls" hideOnMouseLeave hideDelay={4500}>
            <Controls.Group className="vds-controls-group bottom">
                <div className="vds-slider-container">
                    <PlayerTimeSlider classPrefix="vds" />
                </div>

                <div className="vds-controls-row">
                    <div className="vds-controls-left">
                        <PlayButton
                            className="vds-button"
                            onClick={() => {
                                const wasPaused = playerRef.current?.paused;
                                triggerCenterIcon(wasPaused ? 'play' : 'pause');
                            }}
                        >
                            <PlayIcon className="vds-play-icon" />
                            <PauseIcon className="vds-pause-icon" />
                        </PlayButton>

                        <div className="vds-volume-container">
                            <MuteButton className="vds-button">
                                <MuteIcon className="vds-mute-icon" />
                                <VolumeHighIcon className="vds-volume-high-icon" />
                                <VolumeLowIcon className="vds-volume-low-icon" />
                            </MuteButton>

                            <VolumeSlider.Root className="vds-volume-slider">
                                <VolumeSlider.Track className="vds-slider-track">
                                    <VolumeSlider.TrackFill className="vds-slider-track-fill vds-slider-track-main" />
                                </VolumeSlider.Track>
                                <VolumeSlider.Thumb className="vds-slider-thumb" />
                            </VolumeSlider.Root>
                        </div>

                        <div className="vds-time-group">
                            <Time type="current" />
                            <span className="vds-time-divider">/</span>
                            <Time type="duration" />
                        </div>
                    </div>

                    <div className="vds-controls-right">
                        {!isMobile && (
                            <CaptionButton className="vds-button">
                                <ClosedCaptionsIcon className="vds-cc-icon" />
                                <ClosedCaptionsOnIcon className="vds-cc-on-icon" />
                            </CaptionButton>
                        )}

                        <CustomSettingsMenu />

                        <FullscreenButton className="vds-button">
                            <FullscreenIcon className="vds-fs-enter-icon" />
                            <FullscreenExitIcon className="vds-fs-exit-icon" />
                        </FullscreenButton>
                    </div>
                </div>
            </Controls.Group>
        </Controls.Root>
    );
};
