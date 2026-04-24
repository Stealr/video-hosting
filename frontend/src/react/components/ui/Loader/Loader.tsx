import styles from './loader.module.scss';

type LoaderProps = {
    className?: string;
};

export function Loader({ className }: LoaderProps) {
    return <span className={[styles.loader, className].filter(Boolean).join(' ')} />;
}

