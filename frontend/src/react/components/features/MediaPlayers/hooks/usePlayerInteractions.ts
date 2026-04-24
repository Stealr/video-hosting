import { useEffect, useState, useRef, useCallback } from 'react';
import type { MediaPlayerInstance } from '@vidstack/react';

interface UsePlayerInteractionsOptions {
    playerRef: React.RefObject<MediaPlayerInstance | null>;
    enableSpaceToggle?: boolean;
    controlsClassName?: string;
}

export function usePlayerInteractions({ playerRef, enableSpaceToggle = true, controlsClassName = 'vds-controls-group' }: UsePlayerInteractionsOptions) {
    const [showCenterIcon, setShowCenterIcon] = useState(false);
    const [lastAction, setLastAction] = useState<'play' | 'pause' | null>(null);
    const hideIconTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const triggerCenterIcon = useCallback((action: 'play' | 'pause') => {
        setLastAction(action);
        setShowCenterIcon(true);
        
        if (hideIconTimeoutRef.current) {
            clearTimeout(hideIconTimeoutRef.current);
        }
        
        hideIconTimeoutRef.current = setTimeout(() => {
            setShowCenterIcon(false);
        }, 500);
    }, []);

    const handleTogglePlay = useCallback((userInitiated = false) => {
        const wasPaused = playerRef.current?.paused;
        
        if (wasPaused) {
            playerRef.current?.play();
        } else {
            playerRef.current?.pause();
        }
        
        if (userInitiated) {
            triggerCenterIcon(wasPaused ? 'play' : 'pause');
        }
    }, [playerRef, triggerCenterIcon]);

    const handleSurfaceClick = useCallback((e?: React.MouseEvent) => {
        const target = e?.target as HTMLElement;
        const isControlsClick = target?.closest(`.${controlsClassName}`) !== null;

        if (!isControlsClick) {
            handleTogglePlay(true);
        }
    }, [controlsClassName, handleTogglePlay]);

    useEffect(() => {
        if (!enableSpaceToggle) return;

        const handleKeyPress = (event: KeyboardEvent) => {
            if (event.code === 'Space') {
                event.preventDefault();
                handleTogglePlay(true);
            }
        };

        window.addEventListener('keydown', handleKeyPress);

        return () => {
            window.removeEventListener('keydown', handleKeyPress);
        };
    }, [enableSpaceToggle, handleTogglePlay]);

    useEffect(() => {
        return () => {
            if (hideIconTimeoutRef.current) {
                clearTimeout(hideIconTimeoutRef.current);
            }
        };
    }, []);

    return {
        handleTogglePlay,
        handleSurfaceClick,
        showCenterIcon,
        lastAction,
        triggerCenterIcon,
    };
}
