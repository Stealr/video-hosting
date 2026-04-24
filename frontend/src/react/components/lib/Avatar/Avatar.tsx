import clsx from 'clsx';
import styles from './Avatar.module.scss';

type AvatarProps = {
    image: string;
    /**
     * A number is pixels
     */
    size: 's24' | 's32' | 's41' | 's48' | 's62' | 's90' | 's124' | 's160' | 's200';
    className?: string;
};

/** Аватар */
function Avatar({ image, size, className }: AvatarProps) {
    return (
        <div className={clsx(styles.avatar, styles[size], className)}>
            <img src={image || 'https://ifbest.org/uploads/profile/avatar_4_682adc4cf0685.jpg'} alt="avatar" />
        </div>
    );
}

export default Avatar;
