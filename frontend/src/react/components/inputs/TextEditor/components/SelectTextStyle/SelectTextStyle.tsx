import ReactSelect from 'react-select';
import clsx from 'clsx';
import styles from './SelectTextStyle.module.scss';

interface SelectOption {
    value: string;
    label: string;
    icon?: React.ReactNode;
}

interface SelectProps {
    options: SelectOption[];
    value: SelectOption | null;
    onChange: (newValue: SelectOption | null) => void;
    className?: string;
}

function SelectTextStyle({ options, value, onChange, className }: SelectProps) {
    const formatOptionLabel = (option: SelectOption) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {option.icon && <span style={{ display: 'flex', alignItems: 'center' }}>{option.icon}</span>}
            <span>{option.label}</span>
        </div>
    );

    return (
        <ReactSelect
            className={clsx(className, styles.select)}
            classNamePrefix="select"
            options={options}
            value={value}
            onChange={onChange}
            isSearchable={false}
            placeholder="Выбрать"
            getOptionValue={(option) => option.value}
            formatOptionLabel={formatOptionLabel}
        />
    );
}

export default SelectTextStyle;
