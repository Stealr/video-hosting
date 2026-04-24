import type { components } from '@/types/api';

/**
 * Turns backend-relative paths (/storage/...) into absolute URLs using VITE_API_MAIN.
 * Leaves http(s) URLs unchanged (seed data, external CDNs).
 *
 * В dev: пути `/storage/...` остаются относительными — Vite проксирует их на бэкенд (см. vite.config.ts),
 * иначе PHP отдаёт статику в обход Laravel без CORS, и HLS/img с другого origin ломаются.
 */
export function resolvePublicUrl(value: string | null | undefined): string | null {
    if (value == null || value === '') {
        return null;
    }

    const v = value.trim();
    if (/^https?:\/\//i.test(v)) {
        return v;
    }
    if (v.startsWith('//')) {
        return v;
    }

    if (import.meta.env.DEV && v.startsWith('/storage/')) {
        return v.startsWith('/') ? v : `/${v}`;
    }

    const baseRaw = String(import.meta.env.VITE_API_MAIN ?? '').trim();
    const base =
        !baseRaw || baseRaw.toLowerCase() === 'auto' ? '' : baseRaw.replace(/\/$/, '');
    if (!base) {
        return v.startsWith('/') ? v : `/${v}`;
    }

    if (v.startsWith('/')) {
        return `${base}${v}`;
    }

    return `${base}/${v}`;
}

export function normalizeVideoListItem(
    item: components['schemas']['VideoListItem'],
): components['schemas']['VideoListItem'] {
    return {
        ...item,
        thumbnailUrl: resolvePublicUrl(item.thumbnailUrl),
    };
}

export function normalizeVideoDetails(
    item: components['schemas']['VideoDetails'],
): components['schemas']['VideoDetails'] {
    const rawAuthor = (item as { author?: { avatarUrl?: string | null } | null }).author;
    const author =
        rawAuthor && typeof rawAuthor === 'object'
            ? { ...rawAuthor, avatarUrl: resolvePublicUrl(rawAuthor.avatarUrl) }
            : rawAuthor;

    return {
        ...item,
        thumbnailUrl: resolvePublicUrl(item.thumbnailUrl),
        hlsUrl: item.hlsUrl === undefined ? undefined : resolvePublicUrl(item.hlsUrl),
        audioUrl: item.audioUrl === undefined ? undefined : resolvePublicUrl(item.audioUrl),
        ...(author !== undefined ? { author } : {}),
    };
}

export function normalizeArticleListItem(
    item: components['schemas']['ArticleListItem'],
): components['schemas']['ArticleListItem'] {
    return {
        ...item,
        thumbnailUrl: resolvePublicUrl(item.thumbnailUrl),
    };
}

export function normalizeArticleDetails(
    item: components['schemas']['ArticleDetails'],
): components['schemas']['ArticleDetails'] {
    return {
        ...item,
        thumbnailUrl: resolvePublicUrl(item.thumbnailUrl),
    };
}
