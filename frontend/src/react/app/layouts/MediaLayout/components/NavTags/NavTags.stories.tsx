import type { Meta, StoryObj } from '@storybook/react-vite';

import NavTags from './NavTags';

const meta = {
    component: NavTags,
    tags: ['autodocs']
} satisfies Meta<typeof NavTags>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        tags: ['Все', 'Обучение', 'Рукоделие', 'Красота', 'Спорт', 'Канада', 'Рецепты', 'Поезда'],
    },
};
