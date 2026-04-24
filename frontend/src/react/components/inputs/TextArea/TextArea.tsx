import clsx from 'clsx';
import styles from './TextArea.module.scss';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    placeholder?: string;
}

function TextArea({ placeholder, className, ...props }: TextAreaProps) {
    return (
        <textarea
            className={clsx(styles.textarea, className)}
            placeholder={placeholder}
            {...props}
        />
    );
}

export default TextArea;
