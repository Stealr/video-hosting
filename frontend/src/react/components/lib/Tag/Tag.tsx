import React from 'react';
import styles from './tag.module.scss';
import clsx from 'clsx';

type TagProps = {
    children?: React.ReactNode;
    label?: string;
    active?: boolean;
    variant: 'navTag' | 'selector';
} & React.ComponentPropsWithoutRef<'button'>;

function Tag({ children, label, active, variant, ...rest }: TagProps) {
    return (
        <button
            className={clsx(styles.tag, styles[variant], { [styles.active]: active })}
            {...rest}
        >
            {children || label}
        </button>
    );
}

export default Tag;
