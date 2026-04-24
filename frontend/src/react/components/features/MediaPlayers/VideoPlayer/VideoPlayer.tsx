import { memo, useRef } from 'react';
import type { CSSProperties } from 'react';

import {
    type MediaSrc,
    type MediaPlayerInstance,
} from '@vidstack/react';

import { CorePlayer } from '../CorePlayer';
import { CenterPlayPauseOverlay } from '../components/CenterPlayPauseOverlay';
import { VideoControls } from './components/VideoControls';

type SimpleSource = string | MediaSrc;

export interface VideoPlayerProps {
    src: SimpleSource | SimpleSource[];
    poster?: string;
    title?: string;
    style?: CSSProperties;
    autoPlay?: boolean;
    muted?: boolean;
    tracks?: Array<{
        src: string;
        label?: string;
        lang?: string;
        kind?: 'subtitles' | 'captions' | 'descriptions' | 'chapters' | 'metadata';
        default?: boolean;
    }>;
}

const VideoPlayer = memo(function VideoPlayer(props: VideoPlayerProps) {
    const { src, title, style, autoPlay = true, muted = false, tracks } = props;

    const playerRef = useRef<MediaPlayerInstance | null>(null);

    return (
        <CorePlayer
            ref={playerRef}
            src={src}
            title={title}
            style={style}
            autoPlay={autoPlay}
            viewType='video'
            muted={muted}
            tracks={tracks}
            aspectRatio='16/9'
            enableSpaceToggle={true}
            overlay={(showCenterIcon, lastAction) => (
                <CenterPlayPauseOverlay showCenterIcon={showCenterIcon} lastAction={lastAction} />
            )}
            controls={(triggerCenterIcon, playerRef) => (
                <VideoControls triggerCenterIcon={triggerCenterIcon} playerRef={playerRef} />
            )}
        />
    );
});

export default VideoPlayer;
