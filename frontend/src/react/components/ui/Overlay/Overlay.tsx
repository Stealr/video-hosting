import React from 'react';
import { createPortal } from 'react-dom';
import './overlay.scss';

type OverlayProps = {
    /** значение для размытия от 0 до ... в px */
    blur: number;
    /** значение для затемнения от 0.0 до 1.0 */
    blackout: number;
    /** значение для перекрытия: 115 (above-layout) | 104 (below-layout) */
    zIndex: 115 | 104;
    /** функция для закрытия элемента */
    onClick: React.MouseEventHandler<HTMLDivElement>;
};

/**
 * Description - компонет затемняющий задний фон
 */
export default function Overlay({ blur, blackout, zIndex, onClick }: OverlayProps) {
    return (
        <>
            {createPortal(
                <div className="overlay" style={{ zIndex: zIndex }} onClick={onClick}>
                    <div
                        className="overlay__blackout"
                        style={{
                            WebkitBackdropFilter: `blur(${blur}px)`,
                            backdropFilter: `blur(${blur}px)`,
                            backgroundColor: `rgba(0, 0, 0, ${blackout})`,
                        }}
                    ></div>
                </div>,
                document.body
            )}
        </>
    );
}
