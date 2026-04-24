import ReactSelect from 'react-select';
import clsx from 'clsx';
import styles from './Select.module.scss';
import { useTranslation } from 'react-i18next';

interface SelectOption {
    value: string;
    label: string;
}

interface SelectProps {
    options: SelectOption[];
    value: SelectOption | null;
    onChange: (newValue: SelectOption | null) => void;
    className?: string;
}

function Select({ options, value, onChange, className }: SelectProps) {
    const { t } = useTranslation();
    return (
        <ReactSelect
            className={clsx(className, styles.select)}
            classNamePrefix="select"
            options={options}
            value={value}
            onChange={onChange}
            isSearchable={false}
            placeholder={t('settings.selectPlaceholder')}
            getOptionValue={(option) => option.value}
        />
    );
}

export default Select;
