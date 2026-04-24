import SmallActionButton from '@components/buttons/SmallActionButton/SmallActionButton';
import CopyIcon from '@assets/svg/copy.svg?react';

import styles from './CopyButton.module.scss';

function CopyButton({ valueToCopy }: { valueToCopy: string }) {
    const handleCopy = () => {
        navigator.clipboard.writeText(valueToCopy).then(() => alert('Скопировано!'));
    };

    return <SmallActionButton icon={CopyIcon} onClick={handleCopy} className={styles.button} />;
}

export default CopyButton;
