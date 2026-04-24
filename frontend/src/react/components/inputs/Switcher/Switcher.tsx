import { useState } from 'react';

import clsx from 'clsx';

import styles from './Switcher.module.scss';

interface SwitcherProps {
    checked?: boolean;
    onChange?: (checked: boolean) => void;
    disabled?: boolean;
}

function Switcher({ checked = false, onChange, disabled = false }: SwitcherProps) {
    const [isChecked, setIsChecked] = useState(checked);

    const handleChange = () => {
        const newChecked = !isChecked;
        setIsChecked(newChecked);
        onChange?.(newChecked);
    };

    return (
        <label
            className={clsx(styles.switcher, {
                [styles.disabled]: disabled,
            })}
        >
            <input
                type="checkbox"
                checked={isChecked}
                disabled={disabled}
                onChange={handleChange}
                className={styles.input}
            />
            <span className={styles.slider}></span>
        </label>
    );
}

export default Switcher;
