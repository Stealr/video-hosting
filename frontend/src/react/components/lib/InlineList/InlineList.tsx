import clsx from 'clsx';
import React from 'react';
import styles from './InlineList.module.scss'

type InlineListProps = {
    className?: string;
    children: React.ReactNode;
};

/**
 * 
 * @example
 * <InlineList className={styles.customClass}>
 *   <p>element 1</p>
 *   <p>element 2</p>
 *   <p>element 3</p>   
 * </InlineList>
 */
function InlineList({ className, children }: InlineListProps) {
    const childrenArray = React.Children.toArray(children);
    return (
        <div className={clsx(styles.list, className)}>
            {childrenArray.map((child, index) => (
                <React.Fragment key={index}>
                    {index > 0 && <span className={styles.separator}>•</span>}
                    {child}
                </React.Fragment>
            ))}
        </div>
    );
}

export default InlineList;