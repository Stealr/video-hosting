import { Outlet } from 'react-router-dom';
import styles from './UserLibLayout.module.scss'

function UserLibLayout() {
    return ( 
        <div className={styles.userLibLayout}>
            <Outlet />
        </div>
     );
}

export default UserLibLayout;