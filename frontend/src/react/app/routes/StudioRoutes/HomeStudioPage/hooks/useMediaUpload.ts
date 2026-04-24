import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { toast } from 'react-toastify';
import {
    initMedia,
    uploadMediaFile,
    getMediaStatus,
    updateMedia,
    type MediaStatus,
    type MediaType,
} from '@/react/services/api/studio';

interface UseMediaUploadReturn {
    mediaId: number | null;
    uploadProgress: number;
    processingProgress: number;
    status: MediaStatus | null;
    error: string | null;
    startUpload: (file: File) => void;
    saveDraft: (title: string, description: string, type: MediaType) => Promise<void>;
    publish: (title: string, description: string, type: MediaType) => Promise<void>;
}

const POLL_INTERVAL_MS = 3000;

export function useMediaUpload(): UseMediaUploadReturn {
    const { t } = useTranslation();
    const [mediaId, setMediaId] = useState<number | null>(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [processingProgress, setProcessingProgress] = useState(0);
    const [status, setStatus] = useState<MediaStatus | null>(null);
    const [error, setError] = useState<string | null>(null);
    const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const mediaIdRef = useRef<number | null>(null);
    const startedRef = useRef(false);
    /** Avoid duplicate terminal toasts within one upload session */
    const terminalToastRef = useRef<'none' | 'ready' | 'failed'>('none');

    const stopPolling = useCallback(() => {
        if (pollRef.current) {
            clearInterval(pollRef.current);
            pollRef.current = null;
        }
    }, []);

    const startPolling = useCallback(
        (id: number) => {
            stopPolling();
            pollRef.current = setInterval(async () => {
                try {
                    const res = await getMediaStatus(id);
                    setStatus(res.status);
                    setProcessingProgress(res.processingProgress);

                    if (res.error) {
                        setError(res.error);
                    }

                    if (res.status === 'ready' || res.status === 'failed') {
                        stopPolling();
                    }
                } catch {
                    // ignore transient errors, keep polling
                }
            }, POLL_INTERVAL_MS);
        },
        [stopPolling],
    );

    useEffect(() => {
        return () => stopPolling();
    }, [stopPolling]);

    useEffect(() => {
        if (status === 'ready' && terminalToastRef.current !== 'ready') {
            terminalToastRef.current = 'ready';
            toast.success(t('toast.mediaReady'));
        } else if (status === 'failed' && terminalToastRef.current !== 'failed') {
            terminalToastRef.current = 'failed';
            const msg = (error && error.trim()) || t('toast.mediaFailed');
            toast.error(msg);
        }
    }, [status, error, t]);

    const startUpload = useCallback(
        async (file: File) => {
            if (startedRef.current) return;
            startedRef.current = true;
            terminalToastRef.current = 'none';

            try {
                setError(null);
                setUploadProgress(0);
                setProcessingProgress(0);

                const { mediaId: id } = await initMedia();
                setMediaId(id);
                mediaIdRef.current = id;
                setStatus('uploading');

                const uploadRes = await uploadMediaFile(id, file, (pct) => {
                    setUploadProgress(pct);
                });

                setUploadProgress(100);

                if (uploadRes.status === 'ready' || uploadRes.status === 'failed') {
                    const full = await getMediaStatus(id);
                    setStatus(full.status);
                    setProcessingProgress(full.processingProgress);
                    if (full.error) {
                        setError(full.error);
                    }
                    return;
                }

                setStatus('processing');
                startPolling(id);
            } catch (err: unknown) {
                const msg = err instanceof Error ? err.message : 'Upload failed';
                setError(msg);
                setStatus('failed');
            }
        },
        [startPolling],
    );

    const saveDraft = useCallback(
        async (title: string, description: string, type: MediaType) => {
            if (!mediaIdRef.current) return;
            await updateMedia(mediaIdRef.current, {
                title,
                description,
                type,
                publish_after_processing: false,
            });
        },
        [],
    );

    const publish = useCallback(
        async (title: string, description: string, type: MediaType) => {
            if (!mediaIdRef.current) return;
            await updateMedia(mediaIdRef.current, {
                title,
                description,
                type,
                publish_after_processing: true,
            });
        },
        [],
    );

    return {
        mediaId,
        uploadProgress,
        processingProgress,
        status,
        error,
        startUpload,
        saveDraft,
        publish,
    };
}
