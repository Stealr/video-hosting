import SmallActionButton from '@components/buttons/SmallActionButton/SmallActionButton';
import PlusIcon from '@assets/svg/plus.svg?react';

import styles from './PlusButton.module.scss';

function PlusButton({ onClick }: { onClick: () => void }) {
    return <SmallActionButton icon={PlusIcon} onClick={onClick} className={styles.button} />;
}

export default PlusButton;
