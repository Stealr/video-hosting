import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useRef,
    useState,
    type ReactNode,
} from 'react';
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

const POLL_INTERVAL_MS = 3000;

export type StudioMediaUploadApi = {
    mediaId: number | null;
    uploadProgress: number;
    processingProgress: number;
    status: MediaStatus | null;
    error: string | null;
    startUpload: (file: File) => void;
    saveDraft: (title: string, description: string, type: MediaType) => Promise<void>;
    publish: (title: string, description: string, type: MediaType) => Promise<void>;
    notifyVideoStepClosed: (opts: { title: string; fileName: string }) => void;
    miniPanelVisible: boolean;
    miniPanelTitle: string;
    dismissMiniPanel: () => void;
};

const StudioMediaUploadContext = createContext<StudioMediaUploadApi | null>(null);

export function StudioMediaUploadProvider({ children }: { children: ReactNode }) {
    const { t } = useTranslation();
    const [mediaId, setMediaId] = useState<number | null>(null);
    const [uploadProgress, setUploadProgress] = useState(0);
    const [processingProgress, setProcessingProgress] = useState(0);
    const [status, setStatus] = useState<MediaStatus | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [miniPanelVisible, setMiniPanelVisible] = useState(false);
    const [miniPanelTitle, setMiniPanelTitle] = useState('');

    const pollRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const mediaIdRef = useRef<number | null>(null);
    const startedRef = useRef(false);
    const statusRef = useRef<MediaStatus | null>(null);
    const terminalToastRef = useRef<'none' | 'ready' | 'failed'>('none');

    useEffect(() => {
        statusRef.current = status;
    }, [status]);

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
                        startedRef.current = false;
                    }
                } catch {
                    // ignore transient errors, keep polling
                }
            }, POLL_INTERVAL_MS);
        },
        [stopPolling],
    );

    useEffect(() => {
        if (status === 'ready' && terminalToastRef.current !== 'ready') {
            terminalToastRef.current = 'ready';
            toast.success(t('toast.mediaReady'));
            setMiniPanelVisible(false);
        } else if (status === 'failed' && terminalToastRef.current !== 'failed') {
            terminalToastRef.current = 'failed';
            const msg = (error && error.trim()) || t('toast.mediaFailed');
            toast.error(msg);
            setMiniPanelVisible(false);
        }
    }, [status, error, t]);

    useEffect(() => {
        const onBeforeUnload = (e: BeforeUnloadEvent) => {
            if (statusRef.current === 'uploading') {
                e.preventDefault();
                e.returnValue = t('studio.video.background.beforeUnloadWarning');
                return t('studio.video.background.beforeUnloadWarning');
            }
        };
        window.addEventListener('beforeunload', onBeforeUnload);
        return () => window.removeEventListener('beforeunload', onBeforeUnload);
    }, [t]);

    const notifyVideoStepClosed = useCallback((opts: { title: string; fileName: string }) => {
        if (statusRef.current !== 'uploading') {
            return;
        }
        const trimmed = opts.title.trim();
        setMiniPanelTitle(trimmed || opts.fileName);
        setMiniPanelVisible(true);
    }, []);

    const dismissMiniPanel = useCallback(() => {
        setMiniPanelVisible(false);
    }, []);

    const startUpload = useCallback(
        async (file: File) => {
            const s = statusRef.current;
            if (s === 'uploading' || s === 'processing' || s === 'uploaded') {
                toast.warning(t('studio.video.background.uploadInProgress'));
                return;
            }
            if (startedRef.current) {
                return;
            }
            startedRef.current = true;
            terminalToastRef.current = 'none';
            setMiniPanelVisible(false);
            setMiniPanelTitle('');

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
                    startedRef.current = false;
                    return;
                }

                setStatus('processing');
                startPolling(id);
            } catch (err: unknown) {
                const msg = err instanceof Error ? err.message : 'Upload failed';
                setError(msg);
                setStatus('failed');
                startedRef.current = false;
            }
        },
        [startPolling, t],
    );

    const saveDraft = useCallback(async (title: string, description: string, type: MediaType) => {
        if (!mediaIdRef.current) return;
        await updateMedia(mediaIdRef.current, {
            title,
            description,
            type,
            publish_after_processing: false,
        });
    }, []);

    const publish = useCallback(async (title: string, description: string, type: MediaType) => {
        if (!mediaIdRef.current) return;
        await updateMedia(mediaIdRef.current, {
            title,
            description,
            type,
            publish_after_processing: true,
        });
    }, []);

    const value: StudioMediaUploadApi = {
        mediaId,
        uploadProgress,
        processingProgress,
        status,
        error,
        startUpload,
        saveDraft,
        publish,
        notifyVideoStepClosed,
        miniPanelVisible,
        miniPanelTitle,
        dismissMiniPanel,
    };

    return (
        <StudioMediaUploadContext.Provider value={value}>{children}</StudioMediaUploadContext.Provider>
    );
}

export function useStudioMediaUpload(): StudioMediaUploadApi {
    const ctx = useContext(StudioMediaUploadContext);
    if (!ctx) {
        throw new Error('useStudioMediaUpload must be used within StudioMediaUploadProvider');
    }
    return ctx;
}
