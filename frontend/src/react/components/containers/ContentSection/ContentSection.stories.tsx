import type { Meta, StoryObj } from '@storybook/react-vite';

import { MemoryRouter } from 'react-router-dom';
import ContentSection from './ContentSection';

const meta = {
    component: ContentSection,
    tags: ['autodocs'],
    decorators: [
        (Story) => (
            <MemoryRouter>
                <Story />

                <div>
                    следующий блок
                </div>
            </MemoryRouter>
        ),
    ],
    
} satisfies Meta<typeof ContentSection>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        title: 'Название секции',
        href: 'test',
        children: 'content',
    },
};

export const withoutHref: Story = {
    args: {
        title: 'Название секции',
        children: 'content',
    },
};

export const withoutTitle: Story = {
    args: {
        children: 'content',
    },
};
