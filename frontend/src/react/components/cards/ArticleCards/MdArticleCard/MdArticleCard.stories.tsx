import type { Meta, StoryObj } from '@storybook/react-vite';
import MdArticleCard from './MdArticleCard';

const meta = {
    component: MdArticleCard,
    tags: ['autodocs'],

    argTypes: {
        imageUrl: { control: 'text', description: 'URL фонового изображения' },
        title: { control: 'text', description: 'Заголовок статьи' },
        avatar: { control: 'text', description: 'URL аватара автора' },
        author: { control: 'text', description: 'Имя автора' },
        views: { control: 'text', description: 'Количество просмотров' },
        date: { control: 'text', description: 'Дата публикации' },
        text: { control: 'text', description: 'Превью текста статьи' },
    },

    decorators: [
        (Story, context) => {
            const maxWidth = context.parameters.maxWidth || '40rem';
            return (
                <div style={{ maxWidth: maxWidth, margin: 'auto' }}>
                    <Story />
                </div>
            );
        },
    ],
} satisfies Meta<typeof MdArticleCard>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        imageUrl: 'https://picsum.photos/1080/800',
        title: 'Большая статья о путешествиях в далекие страны',
        avatar: 'https://picsum.photos/200',
        author: 'Анна Иванова',
        views: '105 тыс.',
        date: '2 дня назад',
        text: 'Это краткое описание статьи, которое знакомит читателя с ее содержанием. Текст может быть достаточно длинным, чтобы занять несколько строк и продемонстрировать усечение.',
    },
};

export const MinWidthCard: Story = {
    args: Default.args,
    parameters: {
        maxWidth: '30rem',
    },
};

export const WithLongText: Story = {
    args: {
        ...Default.args,
        title: 'Очень длинный заголовок, который определенно не поместится в одну строку и будет перенесен на вторую и даже возможно не поместится во всю длину карточки',
        text: 'Этот текст намеренно сделан очень длинным, чтобы мы могли наглядно увидеть, как работает CSS-свойство для усечения текста до трех строк. Если все настроено правильно, то в конце этого абзаца мы должны увидеть многоточие, что будет сигнализировать об успешном применении стилей.',
    },
};
