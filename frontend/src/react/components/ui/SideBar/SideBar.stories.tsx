import type { Meta, StoryObj } from '@storybook/react-vite';
import { MemoryRouter } from 'react-router-dom';

import SideBar from './SideBar';

const meta = {
    component: SideBar,

    tags: ['autodocs'],

    argTypes: {
        isAuth: {
            control: 'boolean',
        },
    },

    decorators: [
        (Story) => (
            <MemoryRouter>
                <Story />
            </MemoryRouter>
        ),
    ],
} satisfies Meta<typeof SideBar>;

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
