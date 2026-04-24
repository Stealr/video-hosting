import { forwardRef, useRef } from 'react';
import type { CSSProperties, ReactNode } from 'react';
import clsx from 'clsx';

import {
    MediaPlayer,
    MediaProvider,
    Track,
    Captions,
    type MediaSrc,
    useMediaState,
    Poster,
    type MediaPlayerInstance,
} from '@vidstack/react';

import { usePlayerInteractions } from './hooks/usePlayerInteractions';
import './CorePlayer.scss';

type SimpleSource = string | MediaSrc;

export interface CorePlayerProps {
    src: SimpleSource | SimpleSource[];
    title?: string;
    poster?: string;
    style?: CSSProperties;
    autoPlay?: boolean;
    muted?: boolean;
    preload?: 'none' | 'metadata' | 'auto';
    viewType: 'audio' | 'video';
    aspectRatio: '16/9' | '9/16' | '1/1';
    className?: string;
    tracks?: Array<{
        src: string;
        label?: string;
        lang?: string;
        kind?: 'subtitles' | 'captions' | 'descriptions' | 'chapters' | 'metadata';
        default?: boolean;
    }>;
    overlay?: ReactNode | ((showCenterIcon: boolean, lastAction: 'play' | 'pause' | null, triggerCenterIcon: (action: 'play' | 'pause') => void, playerRef: React.RefObject<MediaPlayerInstance | null>) => ReactNode);
    controls?: ReactNode | ((triggerCenterIcon: (action: 'play' | 'pause') => void, playerRef: React.RefObject<MediaPlayerInstance | null>) => ReactNode);
    enableSpaceToggle?: boolean;
    controlsClassName?: string;
}

export const CorePlayer = forwardRef<MediaPlayerInstance, CorePlayerProps>(function CorePlayer(props, ref) {
    const {
        src,
        title,
        poster,
        style,
        autoPlay = false,
        muted = false,
        preload = 'metadata',
        viewType,
        aspectRatio,
        className,
        tracks,
        overlay,
        controls,
        enableSpaceToggle = true,
        controlsClassName = 'vds-controls-group',
    } = props;

    const internalRef = useRef<MediaPlayerInstance | null>(null);
    const playerRef = (ref as React.MutableRefObject<MediaPlayerInstance | null>) || internalRef;
    
    const canPlay = useMediaState('canPlay', playerRef);
    const controlsVisible = useMediaState('controlsVisible', playerRef);

    const { handleSurfaceClick, showCenterIcon, lastAction, triggerCenterIcon } = usePlayerInteractions({
        playerRef,
        enableSpaceToggle,
        controlsClassName,
    });

    return (
        <div className={'vds-player-wrapper'} style={{ aspectRatio: aspectRatio, ...style }}>
            <MediaPlayer
                ref={playerRef}
                title={title}
                poster={poster}
                viewType={viewType}
                src={src}
                playsInline
                autoPlay={autoPlay}
                muted={muted}
                volume={0.5}
                preload={preload}
                crossOrigin="anonymous"
                onClick={handleSurfaceClick}
                className={clsx('vds-player', className, {
                    ['video-loading']: !canPlay,
                    ['cursor-hidden']: controlsVisible === false,
                })}
                style={{aspectRatio: aspectRatio}}
            >
                <MediaProvider>
                    {poster && <Poster className="audio-poster" />}

                    {tracks?.map((t, i) => (
                        <Track
                            key={`${t.src}-${i}`}
                            src={t.src}
                            kind={t.kind ?? 'subtitles'}
                            label={t.label}
                            lang={t.lang}
                            default={Boolean(t.default)}
                        />
                    ))}
                </MediaProvider>

                <Captions className="vds-captions" />

                <div className="vds-overlay" />

                {typeof overlay === 'function' ? overlay(showCenterIcon, lastAction, triggerCenterIcon, playerRef) : overlay}

                {typeof controls === 'function' ? controls(triggerCenterIcon, playerRef) : controls}
            </MediaPlayer>
        </div>
    );
});
