import SearchIcon from '@assets/svg/search.svg?react';
import styles from './MobileSearchBtn.module.scss'

type MobileSearchBtnProps = {
    onClick?: () => void;
};

function MobileSearchBtn({ onClick }: MobileSearchBtnProps) {
    return (
        <button className={styles.mobileSearchBtn} onClick={onClick}>
            <SearchIcon />
        </button>
    );
}

export default MobileSearchBtn;
