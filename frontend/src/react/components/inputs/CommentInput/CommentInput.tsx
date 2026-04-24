import clsx from 'clsx';
import styles from './CommentInput.module.scss';
import { useTranslation } from 'react-i18next';

type CommentInputProps = {
    variant?: string;
    placeholder?: string;
} & React.HTMLAttributes<HTMLInputElement>;

function CommentInput({
    variant,
    ...props
}: CommentInputProps) {
    const { t } = useTranslation();
    return (
        <input
            type="text"
            className={clsx(styles.commentInput, styles[variant])}
            placeholder={t('commentInput.placeholder')}
            {...props}
        />
    );
}

export default CommentInput;
