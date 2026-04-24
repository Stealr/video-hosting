import SearchIcon from '@assets/svg/search.svg?react';
import styles from './SearchResultsContent.module.scss';

const SEARCH_RESULT = [
    { id: 1, text: 'Search query1' },
    { id: 2, text: 'Search query2' },
    { id: 3, text: 'Search query3' },
    { id: 4, text: 'Search query4' },
    { id: 5, text: 'Search query5' },
    { id: 6, text: 'Search query6' },
    { id: 7, text: 'Search query7' },
    { id: 8, text: 'Search query8' },
    { id: 9, text: 'Search query9' },
    { id: 10, text: 'Search query10' },
];

function SearchResultsContent() {
    return (
        <ol className={styles.searchResults}>
            {SEARCH_RESULT.map((result) => (
                <li key={result.id} className={styles.searchItem}>
                    <SearchIcon />
                    <span className={styles.searchText}>{result.text}</span>
                </li>
            ))}
        </ol>
    );
}

export default SearchResultsContent;
