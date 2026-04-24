import type { Meta, StoryObj } from '@storybook/react';

import { ModalProvider } from '@stores/ModalContext';
import { MemoryRouter } from 'react-router-dom';

import Header from './Header';

const meta = {
    component: Header,
    tags: ['autodocs'],

    argTypes: {
        isAuth: {
            control: 'boolean',
        },
    },

    decorators: [
        (Story) => (
            <MemoryRouter>
                <ModalProvider>
                    <Story />
                </ModalProvider>
            </MemoryRouter>
        ),
    ],
} satisfies Meta<typeof Header>;

export default meta;
type Story = StoryObj<typeof meta>;

export const LoggedIn: Story = {
    args: {
        isAuth: true,
    },
};

export const LoggedOut: Story = {
    args: {
        isAuth: false,
    },
};
