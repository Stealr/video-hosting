import type { Meta, StoryObj } from '@storybook/react-vite';
import VideoCard from './VideoCard';

const meta = {
    component: VideoCard,
    tags: ['autodocs'],

    decorators: [
        (Story, context) => {
            const maxWidth = context.parameters.maxWidth || '36rem';

            return (
                <div style={{ maxWidth: maxWidth, margin: 'auto' }}>
                    <Story />
                </div>
            );
        },
    ],

    argTypes: {
        id: { control: 'text', description: 'id видео' },
        thumbnailSrc: { control: 'text', description: 'URL превью видео' },
        videoTitle: { control: 'text', description: 'Заголовок видео' },
        channelAvatarSrc: { control: 'text', description: 'URL аватара канала' },
        channelName: { control: 'text', description: 'Название канала' },
        viewCount: { control: 'text', description: 'Количество просмотров' },
        uploadTime: { control: 'text', description: 'Время загрузки' },
    },
} satisfies Meta<typeof VideoCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        id: 'ghjkgf',
        thumbnailSrc: 'https://picsum.photos/1600/900',
        videoTitle: 'Невероятное путешествие по Исландии',
        channelAvatarSrc: 'https://picsum.photos/200/300',
        channelName: 'Путешествия с Умом',
        viewCount: '1.5 млн',
        uploadTime: '3 недели назад',
    },
};

export const SmallCard: Story = {
    args: Default.args,
    parameters: {
        maxWidth: '30rem',
    },
};

export const LargeCard: Story = {
    args: Default.args,
    parameters: {
        maxWidth: '43.6rem',
    },
};

export const ShortTitle: Story = {
    args: {
        ...Default.args,
        videoTitle: 'Короткий заголовок',
        channelName: 'Краткость',
        viewCount: '10 тыс.',
        uploadTime: '1 день назад',
    },
};

export const LongText: Story = {
    args: {
        id: 'ghjkgf',
        thumbnailSrc: 'https://picsum.photos/1600/900',
        videoTitle:
            'Невероятное путешествие по Исландии: ледники, вулканы и северное сияние и многое другое',
        channelAvatarSrc: 'https://picsum.photos/200/300',
        channelName: 'Путешествия с Умом очень длинное название ',
        viewCount: '1.5 млн',
        uploadTime: '3 недели назад',
    },
};
