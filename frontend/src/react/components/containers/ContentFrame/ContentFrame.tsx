import styles from './ContentFrame.module.scss';
import clsx from 'clsx';

interface ContentFrameProps {
    className?: string;
    children: React.ReactNode;
}

function ContentFrame({ className, children }: ContentFrameProps) {
    return <div className={clsx(styles.contentFrame, className)}>{children}</div>;
}

export default ContentFrame;
