import { useState, useRef, useLayoutEffect, type ReactNode } from 'react';
import styles from './ResponsiveGrid.module.scss';

type CardType = 'videoCard' | 'shortVideoCard' | 'mdArticleCard' | 'audioCard' | 'playlistCard';

// Конфигурация для разных типов карточек
const CARD_CONFIG: Record<CardType, { minWidth: number; gap: number }> = {
    videoCard: { minWidth: 28.6, gap: 1.5 },
    shortVideoCard: { minWidth: 16.8, gap: 2 },
    mdArticleCard: { minWidth: 30, gap: 2.3 },
    audioCard: { minWidth: 15, gap: 1.6 },
    playlistCard: { minWidth: 20, gap: 2.4 },
};

type BaseProps = {
    children: ReactNode;
    maxColumns: number;
    inlineGrid?: boolean;
};

// Вариант 1: Используется cardType (может переопределяться minCardWidth и gap)
type CardTypeProps = BaseProps & {
    cardType: CardType;
    minCardWidth?: number;
    gap?: number;
};

// Вариант 2: Используются явные minCardWidth и gap (без cardType)
type ManualProps = BaseProps & {
    cardType?: never;
    minCardWidth: number;
    gap: number;
};

type ResponsiveGridProps = CardTypeProps | ManualProps;

function ResponsiveGrid({
    children,
    maxColumns,
    cardType,
    minCardWidth,
    gap,
    inlineGrid = false,
}: ResponsiveGridProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [columnCount, setColumnCount] = useState(maxColumns);

    useLayoutEffect(() => {
        const remToPx = (numRem: number) => {
            if (containerRef.current) {
                const computedFontSize = parseFloat(
                    getComputedStyle(document.documentElement).fontSize
                );
                return numRem * computedFontSize;
            }
            return numRem * 16;
        };

        const getMinCardWidthInRem = (): number => {
            // Приоритет 1: явно указанный minCardWidth
            if (minCardWidth !== undefined) {
                return minCardWidth;
            }

            // Приоритет 2: определяем из cardType
            if (cardType) {
                return CARD_CONFIG[cardType].minWidth;
            }

            return 28.6;
        };

        const getGapInRem = (): number => {
            // Приоритет 1: явно указанный gap
            if (gap !== undefined) {
                return gap;
            }

            // Приоритет 2: определяем из cardType
            if (cardType) {
                return CARD_CONFIG[cardType].gap;
            }

            return 1.5;
        };

        const calculateColumnCount = () => {
            if (containerRef.current) {
                const containerWidth = containerRef.current.offsetWidth;
                const minWidthInRem = getMinCardWidthInRem();
                const gapInRem = getGapInRem();
                const pxMinCardWidth = remToPx(minWidthInRem);
                const pxGap = remToPx(gapInRem);

                const calculatedCols = Math.floor(
                    (containerWidth + pxGap) / (pxMinCardWidth + pxGap)
                );

                const newColumnCount = Math.min(calculatedCols, maxColumns);

                if (newColumnCount > 0) {
                    setColumnCount(newColumnCount);
                } else {
                    setColumnCount(1);
                }
            }
        };

        calculateColumnCount();

        const resizeObserver = new ResizeObserver(calculateColumnCount);
        if (containerRef.current) {
            resizeObserver.observe(containerRef.current);
        }

        return () => {
            if (containerRef.current) {
                // eslint-disable-next-line react-hooks/exhaustive-deps
                resizeObserver.unobserve(containerRef.current);
            }
        };
    }, [cardType, minCardWidth, maxColumns, gap]);

    const gridStyle = {
        gridTemplateColumns: `repeat(${columnCount}, 1fr)`,
        gap: `${gap !== undefined ? gap : cardType ? CARD_CONFIG[cardType].gap : 1.5}rem`,
    };

    const containerClass = inlineGrid 
        ? `${styles.gridContainer} ${styles.inlineGrid}`
        : styles.gridContainer;

    return (
        <div ref={containerRef} className={containerClass} style={gridStyle}>
            {children}
        </div>
    );
}

export default ResponsiveGrid;
