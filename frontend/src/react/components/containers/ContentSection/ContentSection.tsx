import React from 'react';
import { Link } from 'react-router-dom';
import './content_section.scss';

import ArrowRightIcon from '@assets/svg/arrows/arrowWithoutTail.svg?react';

type ContentSectionProps = {
    /** Название секции */
    title?: string;
    /** Ссылка для перехода по кнопке смотреть больше */
    href?: string;
    children: React.ReactNode;
};

/**
 * Секция для лент. Если сеции не нужен header, то не указывать title и href
 */
function ContentSection({ title, href, children }: ContentSectionProps) {
    return (
        <section className="section-content">
            {title && (
                <div className="section-content__header">
                    {href ? (
                        <Link to={href} className="section-content__title-link">
                            <h1>{title}</h1>
                            <ArrowRightIcon className="section-content__see-more" />
                        </Link>
                    ) : (
                        <h1>{title}</h1>
                    )}
                </div>
            )}
            {children}
        </section>
    );
}

export default ContentSection;
