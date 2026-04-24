import clsx from 'clsx';
import styles from './FormField.module.scss';

interface FormFieldProps {
    title: React.ReactNode;
    bottomOffset: '3.2rem' | '2.4rem' | '0';
    children: React.ReactNode;
    className?: string;
}

function FormField({ title, className, bottomOffset, children }: FormFieldProps) {
    return (
        <div className={clsx(styles.group, className)} style={{ marginBottom: bottomOffset }}>
            <div className={styles.groupName}>
                {title}
            </div>
            {children}
        </div>
    );
}

export default FormField;
