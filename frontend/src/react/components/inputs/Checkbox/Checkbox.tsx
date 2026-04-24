import React from 'react';
import './checkbox.scss';
import {
    type UseFormRegister,
    type RegisterOptions,
    type FieldValues,
    type Path,
} from 'react-hook-form';

type CheckboxProps<T extends FieldValues> = {
    label: Path<T>;
    register: UseFormRegister<T>;
    validationRules?: RegisterOptions<T>;
    children: React.ReactNode;
} & Omit<React.ComponentPropsWithoutRef<'input'>, 'type'>;

function Checkbox<T extends FieldValues>({
    label,
    register,
    validationRules,
    children,
    ...rest
}: CheckboxProps<T>) {
    return (
        <label className="checkbox">
            <input type="checkbox" {...register(label, validationRules)} {...rest} />
            <span className="checkbox__checkmark"></span>
            <span className="input-small-f">{children}</span>
        </label>
    );
}

export default Checkbox;
