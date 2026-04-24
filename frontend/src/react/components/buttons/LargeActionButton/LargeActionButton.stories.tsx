import type { Meta, StoryObj } from '@storybook/react-vite';
import LargeActionButton from './LargeActionButton';

const meta = {
    component: LargeActionButton,
    tags: ['autodocs'],
    argTypes: {
        children: { control: 'text' },
        color: { control: 'radio', options: ['red', 'greyLight', 'greyDark'] },
        size: { control: 'radio', options: ['full-width', 'compact'] },
        borderRadius: { control: 'radio', options: ['border16', 'border50'] },
        icon: { control: false },
    },
} satisfies Meta<typeof LargeActionButton>;

export default meta;

type Story = StoryObj<typeof meta>;

export const RedFullWidth: Story = {
    args: {
        color: 'red',
        size: 'full-width',
        borderRadius: 'border16',
        children: 'Создать контент',
    },
};

export const RedCompact: Story = {
    args: {
        color: 'red',
        size: 'compact',
        borderRadius: 'border16',
        children: 'Загрузить',
    },
};

export const GreyLightFullWidth: Story = {
    args: {
        color: 'greyLight',
        size: 'full-width',
        borderRadius: 'border16',
        children: 'Применить фильтры',
    },
};

export const GreyLightCompact: Story = {
    args: {
        color: 'greyLight',
        size: 'compact',
        borderRadius: 'border16',
        children: 'Отмена',
    },
};

export const GreyDarkFullWidth: Story = {
    args: {
        color: 'greyDark',
        size: 'full-width',
        borderRadius: 'border16',
        children: 'Сохранить изменения',
    },
};

export const GreyDarkCompact: Story = {
    args: {
        color: 'greyDark',
        size: 'compact',
        borderRadius: 'border16',
        children: 'Закрыть',
    },
};

export const BorderRadius50: Story = {
    args: {
        color: 'red',
        size: 'compact',
        borderRadius: 'border50',
        children: 'Круглая кнопка',
    },
};

export const Disabled: Story = {
    args: {
        color: 'red',
        size: 'full-width',
        borderRadius: 'border16',
        children: 'Отключённая кнопка',
        disabled: true,
    },
};
