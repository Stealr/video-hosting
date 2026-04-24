import { forwardRef, useImperativeHandle, useRef } from 'react';
import type { CSSProperties } from 'react';

import {
    type MediaSrc,
    Controls,
    type MediaPlayerInstance,
} from '@vidstack/react';

import { CorePlayer } from '../CorePlayer';
import { CenterPlayPauseOverlay } from '../components/CenterPlayPauseOverlay';
import { PlayerTimeSlider } from '../components/PlayerTimeSlider';
import './AudioPlayer.scss';

type SimpleSource = string | MediaSrc;

export interface AudioPlayerProps {
    src: SimpleSource | SimpleSource[];
    title?: string;
    poster?: string;
    style?: CSSProperties;
    autoPlay?: boolean;
    muted?: boolean;
    loop?: boolean;
    onVolumeChange?: (volume: number, muted: boolean) => void;
}

export interface AudioPlayerRef {
    toggleMute: () => void;
    setVolume: (volume: number) => void;
    getMuted: () => boolean;
    getVolume: () => number;
}

const AudioPlayer = forwardRef<AudioPlayerRef, AudioPlayerProps>(function AudioPlayer(
    props,
    ref
) {
    const { src, title, poster, style, muted = false, autoPlay = false, onVolumeChange } = props;

    const internalPlayerRef = useRef<MediaPlayerInstance | null>(null);

    useImperativeHandle(ref, () => ({
        toggleMute: () => {
            if (internalPlayerRef.current) {
                const newMuted = !internalPlayerRef.current.muted;
                internalPlayerRef.current.muted = newMuted;
                onVolumeChange?.(internalPlayerRef.current.volume, newMuted);
            }
        },
        setVolume: (newVolume: number) => {
            if (internalPlayerRef.current) {
                internalPlayerRef.current.volume = newVolume;
                if (newVolume > 0 && internalPlayerRef.current.muted) {
                    internalPlayerRef.current.muted = false;
                }
                onVolumeChange?.(newVolume, internalPlayerRef.current.muted);
            }
        },
        getMuted: () => {
            return internalPlayerRef.current?.muted ?? false;
        },
        getVolume: () => {
            return internalPlayerRef.current?.volume ?? 1;
        },
    }));

    return (
        <CorePlayer
            ref={internalPlayerRef}
            src={src}
            title={title}
            poster={poster}
            style={style}
            viewType='audio'
            autoPlay={autoPlay}
            muted={muted}
            preload="auto"
            aspectRatio="1/1"
            enableSpaceToggle={true}
            controlsClassName="audio-controls-group"
            className="audio-player"
            overlay={(showCenterIcon, lastAction) => (
                <CenterPlayPauseOverlay showCenterIcon={showCenterIcon} lastAction={lastAction} />
            )}
            controls={
                <Controls.Root className="audio-controls">
                    <Controls.Group className="audio-controls-group">
                        <div className="audio-slider-container">
                            <PlayerTimeSlider classPrefix="audio" />
                        </div>
                    </Controls.Group>
                </Controls.Root>
            }
        />
    );
});

export default AudioPlayer;
