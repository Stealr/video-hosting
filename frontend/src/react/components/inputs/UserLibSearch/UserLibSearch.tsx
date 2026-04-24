import styles from './UserLibSearch.module.scss'

import SearchIcon from '@assets/svg/search.svg?react'

type UserLibSearchProps = {
    // Add props here if needed in the future
} & React.InputHTMLAttributes<HTMLInputElement>;

function UserLibSearch(props: UserLibSearchProps) {
    return (
        <div className={styles.userLibSearch}>
            <input type="text" {...props} />

            <div className={styles.searchIcon}>
                <SearchIcon />
            </div>
        </div>
    );
}

export default UserLibSearch;
