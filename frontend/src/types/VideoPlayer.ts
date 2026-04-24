export type QualityLevel = {
    height: number;
    bitrate: number;
    width?: number;
    index: number;
};

export type VideoQuality = 'auto' | '2160p' | '1440p' | '1080p' | '720p' | '480p' | '360p' | '240p';

export type VideoPlayerState = {
    playing: boolean;
    volume: number;
    muted: boolean;
    played: number;
    duration: number;
    seeking: boolean;
    showControls: boolean;
    quality: string;
    availableQualities: string[];
};

export type VideoData = {
    id: string;
    title: string;
    hlsUrl: string;
    thumbnailUrl?: string;
    duration?: number;
    publishedAt?: string;
    views?: number;
    likes?: number;
    dislikes?: number;
    author?: {
        id: string;
        name: string;
        avatarUrl?: string;
        subscribers?: number;
        isVerified?: boolean;
    };
};
