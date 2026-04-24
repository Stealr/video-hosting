import clsx from 'clsx';
import styles from './AdButton.module.scss';

type AdBtnProps = {
    variant: 'primary' | 'secondary'
    children: React.ReactNode;
} & React.ComponentPropsWithoutRef<'button'>;

function AdButton({ children, variant, ...rest }: AdBtnProps) {
    return (
        <button className={clsx(styles.adBtn, styles[variant])} {...rest}>
            {children}
        </button>
    );
}

export default AdButton;
