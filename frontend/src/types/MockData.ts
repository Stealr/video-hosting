export interface MockVideo {
    id: number;
    title: string;
    summary: string;
    thumbnailUrl: string;
    duration: string;
    pageViews: number;
    categoryId: number;
    createdAt: string;
    channelUsername: string;
}

export interface MockShort {
    id: number;
    title: string;
    summary: string;
    thumbnailUrl: string;
    duration: string;
    pageViews: number;
    categoryId: number;
    createdAt: string;
    channelUsername: string;
}

export interface MockArticle {
    id: number;
    title: string;
    summary: string;
    thumbnailUrl: string;
    pageViews: number;
    categoryId: number;
    createdAt: string;
}

export interface MockAudio {
    id: number;
    title: string;
    summary: string;
    thumbnailUrl: string;
    duration: string;
    pageViews: number;
    categoryId: number;
    createdAt: string;
}

export interface MockChannel {
    id: number;
    username: string;
    displayName: string;
    description: string;
    avatarUrl: string;
    totalViews: number;
    publicationsCount: number;
    createdAt: string;
}
