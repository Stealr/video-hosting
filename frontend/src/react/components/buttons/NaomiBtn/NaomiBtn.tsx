import NaomiDisabled from '@assets/svg/naomi.svg?react';
import NaomiEnabled from '@assets/svg/naomiStroke.svg?react';
import styles from './NaomiBtn.module.scss';
import { useState } from 'react';

type NaomiBtnProps = { mode: 'default' | 'naomi'; onToggle: () => void };

function NaomiBtn({ mode, onToggle }: NaomiBtnProps) {
    const [clicked, setClicked] = useState(false);

    const onClick = () => {
        setClicked(true);
        onToggle();
        setTimeout(() => setClicked(false), 1500);
    };

    return (
        <button className={`${styles.naomiBtn} ${clicked ? styles.naomi : ''}`} onClick={onClick}>
            {mode === 'default' ? <NaomiDisabled /> : <NaomiEnabled />}
        </button>
    );
}

export default NaomiBtn;
