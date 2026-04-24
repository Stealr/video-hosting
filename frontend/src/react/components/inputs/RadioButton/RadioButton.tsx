import React, { forwardRef } from 'react';
import styles from './RadioButton.module.scss';

type RadioButtonProps = {
    value: string;
    checked?: boolean;
    children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<'input'>, 'type'>;

const RadioButton = forwardRef<HTMLInputElement, RadioButtonProps>(
    ({ value, checked, children, ...rest }, ref) => {
        return (
            <label className={styles.radioButton}>
                <input
                    type="radio"
                    value={value}
                    checked={checked}
                    ref={ref}
                    {...rest}
                />
                <span className={styles.radioButton__mark}></span>
                <span className={styles.radioButton__label}>{children}</span>
            </label>
        );
    }
);

RadioButton.displayName = 'RadioButton';

export default RadioButton;
