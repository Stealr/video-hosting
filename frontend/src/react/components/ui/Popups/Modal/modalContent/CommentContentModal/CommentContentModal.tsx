import CommentBlock from '@/react/app/routes/PublicRoutes/Viewers/ShortVideoViewerPage/components/CommentBlock/CommentBlock';

import styles from './CommentContentModal.module.scss'

function CommentContentModal({ comments }: { comments: any }) {
    return ( 
        <div className={styles.commentBlock}>
            <CommentBlock comments={comments} />
        </div>
     );
}

export default CommentContentModal;