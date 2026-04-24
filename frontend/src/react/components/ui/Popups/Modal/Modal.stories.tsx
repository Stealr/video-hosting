import type { Meta, StoryObj } from '@storybook/react-vite';

import LoginContentModal from './modalContent/LoginContentModal/LoginContentModal';
import { MemoryRouter } from 'react-router-dom';
import { ModalProvider } from '@stores/ModalContext';
import Modal from './Modal';

const meta = {
    component: Modal,
    argTypes: {
        content: { control: false },
        onClose: { control: false },
    },
    decorators: [
        (Story) => (
            <MemoryRouter>
                <ModalProvider>
                    <div style={{ height: `100vh` }}>
                        <Story />
                    </div>
                </ModalProvider>
            </MemoryRouter>
        ),
    ],
} satisfies Meta<typeof Modal>;

export default meta;

type Story = StoryObj<typeof meta>;

const handleClose = () => console.log('Popover close triggered');

export const LoginModal: Story = {
    name: 'Visible: login modal',
    args: {
        onClose: handleClose,
        content: <LoginContentModal />,
    },
};
