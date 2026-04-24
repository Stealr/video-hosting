import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { type EmblaOptionsType } from 'embla-carousel';
import styles from './CardSlider.module.scss';
import { PrevButton, NextButton } from './components/EmblaCarouselArrowButtons';
import { usePrevNextButtons } from './hooks/usePrevNextButtons';

const OPTIONS: EmblaOptionsType = {
    align: 'start',
    containScroll: 'trimSnaps',
    dragFree: true,
};

type CardSliderProps<TProps extends object> = {
    data: TProps[];
    ComponentCard: React.ComponentType<TProps>;
    slidesPerView?: number | 'auto';
    dragFree?: boolean;
    gap?: number;
};
function CardSlider<TProps extends object>({
    data,
    ComponentCard,
    slidesPerView,
    dragFree,
    gap = 1.6,
}: CardSliderProps<TProps>) {
    const [emblaRef, emblaApi] = useEmblaCarousel({ ...OPTIONS, dragFree });

    const { prevBtnDisabled, nextBtnDisabled, onPrevButtonClick, onNextButtonClick } =
        usePrevNextButtons(emblaApi);

    return (
        <div className={styles.embla}>
            <div className={styles.embla__viewport} ref={emblaRef}>
                <div
                    className={styles.embla__container}
                    style={{
                        ...(slidesPerView && slidesPerView !== 'auto'
                            ? ({ '--slides-per-view': slidesPerView } as React.CSSProperties)
                            : ({ '--slides-per-view': 'auto' } as React.CSSProperties)),
                        '--gap': `${gap}rem`,
                    }}
                >
                    {data.map((card, index) => (
                        <div className={styles.embla__slide} key={index}>
                            <ComponentCard {...card} />
                        </div>
                    ))}
                </div>
            </div>

            <PrevButton onClick={onPrevButtonClick} disabled={prevBtnDisabled} />
            <NextButton onClick={onNextButtonClick} disabled={nextBtnDisabled} />
        </div>
    );
}

export default CardSlider;
