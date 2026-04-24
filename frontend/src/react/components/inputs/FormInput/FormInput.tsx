import {
    type UseFormRegister,
    type RegisterOptions,
    type FieldValues,
    type Path,
} from 'react-hook-form';
import clsx from 'clsx';
import styles from './FormInput.module.scss';

type InputProps<T extends FieldValues> = {
    variant: 'loginModalV' | 'commonV';
    label: Path<T>;
    register: UseFormRegister<T>;
    validationRules?: RegisterOptions<T>;
} & React.ComponentPropsWithoutRef<'input'>;

/**
 * Description - текстовое поле для форм
 */
function FormInput<T extends FieldValues>({
    variant,
    label,
    register,
    validationRules = {},
    ...rest
}: InputProps<T>) {
    const inputClasses = clsx(
        styles.input,
        variant && styles[`input--variant-${variant}`]
    );

    return <input {...register(label, validationRules)} className={inputClasses} {...rest} />;
}

export default FormInput;
