import type { Meta, StoryObj } from '@storybook/react-vite';
import ShortVideoCard from './ShortVideoCard';

const meta = {
    component: ShortVideoCard,
    tags: ['autodocs'],

    decorators: [
        (Story, context) => {
            const maxWidth = context.parameters.maxWidth || '25rem';

            return (
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, maxWidth: maxWidth }}>
                    <Story />
                </ul>
            );
        },
    ],

    argTypes: {
        imageUrl: { control: 'text', description: 'URL изображения-превью' },
        title: { control: 'text', description: 'Заголовок видео' },
        views: { control: 'text', description: 'Количество просмотров (форматированная строка)' },
    },
} satisfies Meta<typeof ShortVideoCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        id: 'jdklfg',
        imageUrl: 'https://picsum.photos/450/648',
        title: 'Интересное название для короткого видео, которое может занять две строки',
        views: '1.2 млн просмотров',
    },
};

export const SmallCard: Story = {
    args: Default.args,
    parameters: {
        maxWidth: '16.8rem',
    },
};

export const LargeCard: Story = {
    args: Default.args,
    parameters: {
        maxWidth: '25rem',
    },
};

export const WithLongTitle: Story = {
    ...Default,
    args: {
        ...Default.args,
        title: 'Это очень-очень длинный заголовок, созданный специально для проверки того, как работает усечение текста до двух строк.',
    },
};
