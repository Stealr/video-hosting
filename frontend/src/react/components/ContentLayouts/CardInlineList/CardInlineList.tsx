import styles from './CardInlineList.module.scss';
import { Children } from 'react';

type CardListProps = {
    amountCols: number;
    children: React.ReactNode;
};

const CardInlineList = ({ amountCols, children }: CardListProps) => {
    const childrenArray = Children.toArray(children);
    const displayedChildren = childrenArray.slice(0, amountCols);

    return (
        <div
            className={styles.cardList}
            style={{ gridTemplateColumns: `repeat(${amountCols}, 1fr)` }}
        >
            {displayedChildren}
        </div>
    );
};

export default CardInlineList;
