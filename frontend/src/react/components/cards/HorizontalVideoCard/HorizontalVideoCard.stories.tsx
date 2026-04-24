import type { Meta, StoryObj } from '@storybook/react-vite';

import HorizontalVideoCard from './HorizontalVideoCard';

const meta = {
    component: HorizontalVideoCard,
    tags: ['autodocs'],

    argTypes: {
        thumbnailSrc: { control: 'text', description: 'URL превью видео' },
        videoTitle: { control: 'text', description: 'Заголовок видео' },
        channelAvatarSrc: { control: 'text', description: 'URL аватара канала' },
        channelName: { control: 'text', description: 'Название канала' },
        viewCount: { control: 'number', description: 'Количество просмотров' },
        uploadTime: { control: 'text', description: 'Время загрузки (ISO формат)' },
        description: { control: 'text', description: 'Описание видео' },
        size: {
            control: { type: 'select' },
            options: ['sm', 'md', 'lg'],
        },
    },
} satisfies Meta<typeof HorizontalVideoCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        thumbnailSrc: 'https://picsum.photos/1600/900',
        videoTitle: 'Невероятное путешествие по Исландии',
        channelAvatarSrc: 'https://picsum.photos/200/300',
        channelName: 'Путешествия с Умом',
        viewCount: 1500000,
        uploadTime: '2025-11-13T14:00:00Z',
        description: 'Исследуйте ледяные пейзажи Исландии, от гейзеров до северного сияния в этом захватывающем путешествии.',
        size: 'lg',
    },
};

export const SmallCard: Story = {
    args: {
        ...Default.args,
        size: 'sm',
    },
};

export const SmallCardLongText: Story = {
    args: {
        thumbnailSrc: 'https://picsum.photos/1600/900',
        videoTitle:
            'Потрясающее исследование Амазонки: древние племена, гигантские деревья и тайны, скрытые под кронами вековых джунглей',
        channelAvatarSrc: 'https://picsum.photos/200/300',
        channelName:
            'Неугомонный Путешественник с Самыми Подробными Экспедициями и Увлекательными Историями со Всего Света',
        viewCount: 2800000,
        uploadTime: '2025-10-04T14:00:00Z',
        description:
            'Этот документальный фильм рассказывает о путешествии в сердце Амазонки, где исследователи сталкиваются с непредсказуемой природой, загадочными племенами и невероятными существами, которых редко видели люди. Видео сочетает в себе красоту дикой природы и глубину человеческих историй.',
        size: 'sm',
    },
};

export const MediumCard: Story = {
    args: {
        ...Default.args,
        size: 'md',
    },
};

export const LargeCardLongText: Story = {
    args: {
        thumbnailSrc: 'https://picsum.photos/1600/900',
        videoTitle:
            'Эпическое путешествие по древним дорогам Азии: от заснеженных вершин Гималаев до оживлённых базаров Стамбула и забытых храмов Индонезии',
        channelAvatarSrc: 'https://picsum.photos/200/300',
        channelName:
            'Открыватели Миров — документальные экспедиции и открытия, которые меняют взгляд на путешествия',
        viewCount: 4100000,
        uploadTime: '2025-07-04T12:00:00Z',
        description:
            'Фильм проведёт зрителя через тысячи километров древних торговых путей, известных как Великий шёлковый путь. Это история культур, ремёсел и приключений, которые формировали современный мир. Захватывающие виды, интервью с местными жителями и непередаваемая атмосфера странствий делают этот ролик настоящим шедевром.',
        size: 'lg',
    },
};

// export const ShortTitle: Story = {
//     args: {
//         ...Default.args,
//         videoTitle: 'Короткий заголовок',
//         channelName: 'Краткость',
//         viewCount: '10 тыс.',
//         uploadTime: '1 день назад',
//     },
// };
