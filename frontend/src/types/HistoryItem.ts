import { type VideoCardTypes } from './VideoCard';
import { type ContentType } from './ContentTypeOption';

export type { ContentType };

// Базовые типы контента
export type VideoHistoryItem = VideoCardTypes & {
    type: 'video';
};

export type ClipHistoryItem = {
    type: 'clips';
    id: string;
    imageUrl: string;
    title: string;
    views: number;
};

export type ArticleHistoryItem = {
    type: 'articles';
    id: string;
    imageUrl: string;
    title: string;
    avatar: string;
    author: string;
    views: number;
    date: string;
    text: string;
};

export type MusicHistoryItem = {
    type: 'music';
    id: string;
    imageUrl: string;
    title: string;
    author: string;
};

// Union тип для всех типов контента
export type HistoryContentItem = VideoHistoryItem | ClipHistoryItem | ArticleHistoryItem | MusicHistoryItem;

// Элемент истории с временной меткой
export type HistoryItem = {
    content: HistoryContentItem;
    viewedAt: string; // ISO 8601 формат
};

// Группа контента одного типа, просмотренного последовательно
export type ContentGroup = {
    type: ContentType;
    items: HistoryContentItem[];
};

// Секция дня с группами контента
export type DaySection = {
    date: string; // ISO 8601 дата (только день)
    label: string; // "Сегодня", "Вчера" или отформатированная дата
    groups: ContentGroup[];
};
