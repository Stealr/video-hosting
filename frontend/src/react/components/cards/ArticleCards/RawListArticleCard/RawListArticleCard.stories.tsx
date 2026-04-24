import type { Meta, StoryObj } from '@storybook/react-vite';

import RawListArticleCard from './RawListArticleCard';

const meta = {
    component: RawListArticleCard,
    argTypes: {
        imageUrl: { control: 'text' },
        title: { control: 'text' },
        views: { control: 'text' },
        date: { control: 'text' },
        text: { control: 'text' },
    },
} satisfies Meta<typeof RawListArticleCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        imageUrl: 'https://picsum.photos/800/600',
        title: 'Стандартный заголовок статьи',
        views: '1,2 тыс.',
        date: '2 дня назад',
        text: 'Это краткое описание статьи, которое занимает одну или две строки и дает представление о содержании.',
    },
};

export const LongText: Story = {
    args: {
        imageUrl: 'https://picsum.photos/800/600',
        title: 'Очень длинный заголовок статьи, который, скорее всего, не поместится в одну строку и должен будет как-то красиво перенестись или обрезаться',
        views: '500',
        date: '1 час назад',
        text: 'Это невероятно длинное описание статьи, которое мы используем для тестирования того, как компонент будет обрабатывать переполнение текстом. Оно должно либо обрезаться с многоточием (если в CSS есть -webkit-line-clamp), либо просто занять несколько строк, не ломая верстку. Мы продолжаем писать, чтобы убедиться, что текста действительно много.',
    },
};

export const ShortText: Story = {
    args: {
        imageUrl: 'https://picsum.photos/800/600',
        title: 'Коротко.',
        views: '1',
        date: 'сейчас',
        text: 'Всего пара слов.',
    },
};

export const PopularAndOld: Story = {
    args: {
        imageUrl: 'https://picsum.photos/800/600',
        title: 'Самая популярная статья за все время',
        views: '10 456 789',
        date: '3 года назад',
        text: 'Эта статья бьет все рекорды по просмотрам, несмотря на то, что была опубликована довольно давно.',
    },
};