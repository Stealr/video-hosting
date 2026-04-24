import type { Meta, StoryObj } from '@storybook/react-vite';
import SmArtCard from './SmArtCard';

const meta = {
    component: SmArtCard,
    tags: ['autodocs'],

    argTypes: {
        imageUrl: { control: 'text', description: 'URL изображения' },
        title: { control: 'text', description: 'Заголовок статьи' },
        author: { control: 'text', description: 'Имя автора' },
        date: { control: 'text', description: 'Дата публикации' },
    },

    decorators: [
        (Story, context) => {
            const maxWidth = context.parameters.maxWidth || '43.6rem';
            return (
                <div style={{ maxWidth: maxWidth, margin: 'auto' }}>
                    <Story />
                </div>
            );
        },
    ],
} satisfies Meta<typeof SmArtCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        imageUrl: 'https://picsum.photos/600',
        title: 'Небольшая статья о чем-то очень интересном',
        author: 'Имя Автора',
        date: '5 дней назад',
    },
};

export const NarrowCard: Story = {
    args: Default.args,
    parameters: {
        maxWidth: '34rem',
    },
};

export const WithLongTitle: Story = {
    args: {
        ...Default.args,
        title: 'Очень длинный заголовок, который был специально написан, чтобы проверить, как работает усечение текста до двух строк.',
    },
};
