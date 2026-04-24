import type { Meta, StoryObj } from '@storybook/react-vite';
import { useForm } from 'react-hook-form';
import Checkbox from './Checkbox';

const meta = {
    component: Checkbox,
    tags: ['autodocs'],
    argTypes: {
        children: {
            control: 'text',
            description: 'Текст рядом с чекбоксом',
        },
        disabled: {
            control: 'boolean',
            description: 'Отключить чекбокс',
        },
    },
} satisfies Meta<typeof Checkbox>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    render: (args) => {
        type FormFields = {
            agree: boolean;
        };

        const { register } = useForm<FormFields>();

        return (
            <Checkbox {...args} register={register} />
        );
    },
    args: {
        label: 'agree',
        children: 'тут какой то длинный текст',
    },
};