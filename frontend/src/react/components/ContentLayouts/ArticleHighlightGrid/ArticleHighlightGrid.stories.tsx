import type { Meta, StoryObj } from '@storybook/react-vite';
import { CardArticleData } from '@/react/mock/Data/CardArticleData';
import ArticleHighlightGrid from './ArticleHighlightGrid';

const meta = {
    component: ArticleHighlightGrid,
    tags: ['autodocs'],
} satisfies Meta<typeof ArticleHighlightGrid>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        articles: CardArticleData,
    },
};
