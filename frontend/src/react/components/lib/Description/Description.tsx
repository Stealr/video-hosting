import styles from './Description.module.scss';

function Description({ desc }: { desc: string }) {
    return <div dangerouslySetInnerHTML={{ __html: desc }} className={styles.desc} />;
}

export default Description;
