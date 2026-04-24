// src/components/Avatar/Avatar.stories.tsx

import type { Meta, StoryObj } from '@storybook/react';
import Avatar from './Avatar';

const meta = {
    // title: 'UI/Avatar',
    component: Avatar,
    tags: ['autodocs'],
    argTypes: {
        size: {
            control: { type: 'select' },
            options: ['xs', 'sm', 'md', 'lg'],
        },
        image: {
            control: { type: 'text' },
        },
    },
} satisfies Meta<typeof Avatar>;

export default meta;

type Story = StoryObj<typeof meta>;

export const XSmall: Story = {
    args: {
        image: 'https://picsum.photos/360',
        size: 'xs',
    },
};

export const Small: Story = {
    args: {
        image: 'https://picsum.photos/360',
        size: 'sm',
    },
};

export const Medium: Story = {
    args: {
        image: 'https://picsum.photos/360',
        size: 'md',
    },
};

export const Large: Story = {
    args: {
        image: 'https://picsum.photos/360',
        size: 'lg',
    },
};