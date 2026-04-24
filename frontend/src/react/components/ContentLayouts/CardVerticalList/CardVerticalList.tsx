import styles from './CardVerticalList.module.scss'

type CardVerticalListProps = {
    children: React.ReactNode;
};

function CardVerticalList({children}: CardVerticalListProps) {
    return ( 
        <div className={styles.cardList}>
            {children}
        </div>
     );
}

export default CardVerticalList;