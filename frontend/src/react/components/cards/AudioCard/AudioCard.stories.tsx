import type { Meta, StoryObj } from '@storybook/react-vite';
import AudioCard from './AudioCard';

const meta = {
    component: AudioCard,
    tags: ['autodocs'],

    argTypes: {
        imageUrl: { control: 'text', description: 'URL обложки трека' },
        title: { control: 'text', description: 'Название трека' },
        author: { control: 'text', description: 'Исполнитель' },
    },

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
} satisfies Meta<typeof AudioCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        id: 'dasdkl',
        imageUrl: 'https://picsum.photos/400',
        title: 'Название нового трека, которое может быть длинным',
        author: 'Имя Исполнителя',
    },
};

export const SmallCard: Story = {
    args: Default.args,
    parameters: {
        maxWidth: '17.2rem',
    },
};

export const LargeCard: Story = {
    args: Default.args,
    parameters: {
        maxWidth: '25rem',
    },
};

export const WithLongTitle: Story = {
    args: {
        ...Default.args,
        title: 'Это супер-длинное название музыкального трека, которое было создано специально для того, чтобы проверить, как работает усечение текста до двух строк.',
        author: 'Имя Исполнителя длинное очень и возможно',
    },
};

export const GridView: Story = {
    parameters: { maxWidth: 'none' },
    render: (args) => (
        <ul
            style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(18rem, 1fr))',
                gap: '1.6rem',
                listStyle: 'none',
                padding: 0,
            }}
        >
            <AudioCard {...args} />
            <AudioCard {...args} title="Второй трек" author="Другой исполнитель" />
            <AudioCard {...args} title="Третий трек" author="Еще один автор" />
        </ul>
    ),
    args: {
        ...Default.args,
    },
};
