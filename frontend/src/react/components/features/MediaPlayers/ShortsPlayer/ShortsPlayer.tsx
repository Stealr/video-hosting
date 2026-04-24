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
import './ShortsPlayer.scss';

type SimpleSource = string | MediaSrc;

export interface ShortsPlayerProps {
    src: SimpleSource | SimpleSource[];
    title?: string;
    style?: CSSProperties;
    autoPlay?: boolean;
    muted?: boolean;
    loop?: boolean;
    onVolumeChange?: (volume: number, muted: boolean) => void;
}

export interface ShortsPlayerRef {
    toggleMute: () => void;
    setVolume: (volume: number) => void;
    getMuted: () => boolean;
    getVolume: () => number;
    play: () => void;
    pause: () => void;
}

const ShortsPlayer = forwardRef<ShortsPlayerRef, ShortsPlayerProps>(function ShortsPlayer(
    props,
    ref
) {
    const { src, title, style, muted = false, autoPlay = true, onVolumeChange } = props;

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
            return internalPlayerRef.current?.muted ?? true;
        },
        getVolume: () => {
            return internalPlayerRef.current?.volume ?? 1;
        },
        play: () => {
            internalPlayerRef.current?.play();
        },
        pause: () => {
            internalPlayerRef.current?.pause();
        },
    }));

    return (
        <CorePlayer
            ref={internalPlayerRef}
            src={src}
            title={title}
            style={style}
            autoPlay={autoPlay}
            muted={muted}
            viewType='video'
            preload="auto"
            aspectRatio="9/16"
            enableSpaceToggle={true}
            controlsClassName="shorts-controls-group"
            className="shorts-player"
            overlay={(showCenterIcon, lastAction) => (
                <CenterPlayPauseOverlay showCenterIcon={showCenterIcon} lastAction={lastAction} />
            )}
            controls={
                <Controls.Root className="shorts-controls">
                    <Controls.Group className="shorts-controls-group">
                        <div className="shorts-slider-container">
                            <PlayerTimeSlider classPrefix="shorts" />
                        </div>
                    </Controls.Group>
                </Controls.Root>
            }
        />
    );
});

export default ShortsPlayer;
