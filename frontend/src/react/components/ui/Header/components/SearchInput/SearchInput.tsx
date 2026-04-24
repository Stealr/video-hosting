import { useState } from 'react';
import NaomiBtn from '@components/buttons/NaomiBtn/NaomiBtn';
import styles from './SearchInput.module.scss';
import SearchIcon from '@assets/svg/search.svg?react';
import clsx from 'clsx';
import { Popover } from '@components/ui/Popups/Popover';
import SearchResultsContent from '@components/ui/Popups/Popover/popoverContent/SearchResultsContent/SearchResultsContent';
import { useTranslation } from 'react-i18next';

type SearchInputProps = {
    mode: 'default' | 'naomi';
    onModeChange: (mode: 'default' | 'naomi') => void;
};

function SearchInput({ mode, onModeChange }: SearchInputProps) {
    const [searchValue, setSearchValue] = useState('');
    const [isPopoverOpen, setIsPopoverOpen] = useState(false);

    const { t } = useTranslation();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value;
        setSearchValue(value);
        setIsPopoverOpen(value.trim().length > 0);
    };

    return (
        <div className={styles.search}>
            {mode === 'naomi' && (
                <button
                    className={clsx(styles.defaultSearchBtn)}
                    type="button"
                    onClick={() => onModeChange('default')}
                >
                    <SearchIcon className={`${styles.icon}`} />
                </button>
            )}

            <Popover
                trigger={
                    <div
                        className={`${styles.inputContainer} ${mode === 'naomi' ? styles['inputContainer--naomi'] : ''}`}
                    >
                        <input
                            type="text"
                            placeholder={t('searchInput.placeholder')}
                            value={searchValue}
                            onChange={handleInputChange}
                        />
                    </div>
                }
                content={<SearchResultsContent />}
                isOpen={isPopoverOpen}
                onOpenChange={setIsPopoverOpen}
                placement="bottom"
                disableClick={true}
                matchReferenceWidth={true}
            />

            <div className={styles.icons}>
                <SearchIcon className={`${styles.icon}`} />
                <NaomiBtn
                    mode={mode}
                    onToggle={() => onModeChange(mode === 'default' ? 'naomi' : 'default')}
                />
            </div>
        </div>
    );
}

export default SearchInput;
