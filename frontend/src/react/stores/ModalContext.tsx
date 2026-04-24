import { createContext, useState, useCallback, type ReactElement, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Modal from '@components/ui/Popups/Modal/Modal';

interface ModalState {
    isOpen: boolean;
    content: ReactElement | null;
    /**
     * Размер заголовка модального окна
     * 'large' - padding 20px 28px and divLine
     * 'medium' - padding 20px 28px without divLine
     * 'small' - padding 1.7rem 1.7rem 0 1.7rem
     */
    headerSize: 'large' | 'medium' | 'small' | null;
    /**
     * Название модального окна, которое будет отображаться в header слева от кнопки закрытия
     */
    modalName?: string;
}

interface ModalContextType {
    openModal: (
        content: ReactElement,
        headerSize: 'large' | 'medium' | 'small',
        modalName?: string
    ) => void;
    closeModal: () => void;
}

export const ModalContext = createContext<ModalContextType | null>(null);

export const ModalProvider = ({ children }: { children: React.ReactNode }) => {
    const [modalState, setModalState] = useState<ModalState>({
        isOpen: false,
        content: null,
        headerSize: null,
        modalName: undefined,
    });

    const location = useLocation();

    const openModal = useCallback(
        (content: ReactElement, headerSize: 'large' | 'medium' | 'small', modalName?: string) => {
            setModalState({ isOpen: true, content, headerSize, modalName });
        },
        []
    );

    const closeModal = useCallback(() => {
        setModalState({ isOpen: false, content: null, headerSize: null, modalName: undefined });
    }, []);

    useEffect(() => {
        closeModal();
    }, [location.pathname, location.search, closeModal]);

    return (
        <ModalContext.Provider value={{ openModal, closeModal }}>
            {children}
            {modalState.isOpen && (
                <Modal
                    content={modalState.content}
                    onClose={closeModal}
                    headerSize={modalState.headerSize!}
                    modalName={modalState.modalName}
                />
            )}
        </ModalContext.Provider>
    );
};
