import { useState } from 'react';
import ArrowIcon from '@assets/svg/arrows/arrowWithoutTail.svg?react';
import styles from './ContentNavigation.module.scss';
import clsx from 'clsx';
import { scrollToHeading } from '../../utils/parseHeadings';
import type { Heading } from '../../utils/parseHeadings';
import { useTranslation } from 'react-i18next';

interface ContentNavigationProps {
    headings: Heading[];
}

function ContentNavigation({ headings }: ContentNavigationProps) {
    const [isOpen, setIsOpen] = useState(false);

    const { t } = useTranslation();

    const handleHeadingClick = (id: string) => {
        scrollToHeading(id);
    };

    if (headings.length === 0) {
        return null;
    }

    return (
        <div className={styles.contentNavigation}>
            <button className={styles.headerBtn} onClick={() => setIsOpen(!isOpen)}>
                <p>{t('contentNavigation.title')}</p>
                <ArrowIcon className={clsx(styles.arrowIcon, { [styles.opened]: isOpen })}/>
            </button>
            {isOpen && (
                <ul className={styles.list}>
                    {headings.map((heading) => (
                        <li 
                            key={heading.id}
                            style={{ paddingLeft: `${(heading.level - 1) * 12}px` }}
                        >
                            <button 
                                className={styles.listItemBtn}
                                onClick={() => handleHeadingClick(heading.id)}
                            >
                                {heading.text}
                            </button>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}

export default ContentNavigation;
