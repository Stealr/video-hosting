import clsx from 'clsx';
import styles from './Input.module.scss';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    className?: string;
}

function Input({ className, ...props }: InputProps) {
    return <input className={clsx(styles.input, className)} {...props} />;
}

export default Input;
