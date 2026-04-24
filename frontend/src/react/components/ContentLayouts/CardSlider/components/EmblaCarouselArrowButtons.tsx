import React, { type PropsWithChildren } from 'react';

import ArrowIcon from '@assets/svg/arrows/arrowWithoutTail.svg?react';
import styles from '../CardSlider.module.scss';

type PrevNextButtonPropType = PropsWithChildren<
    React.DetailedHTMLProps<React.ButtonHTMLAttributes<HTMLButtonElement>, HTMLButtonElement>
>;

export const PrevButton = ({ children, ...restProps }: PrevNextButtonPropType) => {
    return (
        <button
            className={`${styles.embla__button} ${styles.embla__button_prev}`}
            type="button"
            {...restProps}
        >
            <ArrowIcon className={styles.embla__button__svg} />
            {children}
        </button>
    );
};

export const NextButton: React.FC<PrevNextButtonPropType> = ({
    children,
    ...restProps
}: PrevNextButtonPropType) => {
    return (
        <button
            className={`${styles.embla__button} ${styles.embla__button_next}`}
            type="button"
            {...restProps}
        >
            <ArrowIcon className={styles.embla__button__svg} />
            {children}
        </button>
    );
};
