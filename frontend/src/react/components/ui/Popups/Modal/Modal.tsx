import { createPortal } from 'react-dom';
import Overlay from '@components/ui/Overlay/Overlay';
import { useLockScroll } from '@hooks/useLockScroll';
import { useKeyDown } from '@hooks/useKeyDown';
import styles from './modal.module.scss';

import CloseIcon from '@assets/svg/close.svg?react';
import clsx from 'clsx';

type ModalProps = {
    content: React.ReactNode;
    onClose: () => void;
    modalName?: string;
    /**
     * Размер заголовка модального окна
     * 'large' - padding 20px 28px and divLine
     * 'medium' - padding 20px 28px without divLine
     * 'small' - padding 1.7rem 1.7rem 0 1.7rem
     */
    headerSize: 'large' | 'medium' | 'small';
};

const Modal = ({ content, onClose, modalName, headerSize }: ModalProps) => {
    useLockScroll(true);
    useKeyDown((e: KeyboardEvent) => {
        if (e.key === 'Escape') onClose();
    });

    return createPortal(
        <>
            <Overlay blur={13} blackout={0.64} zIndex={115} onClick={onClose} />
            <div className={styles.portalModal} role="dialog" aria-modal="true">
                <div
                    className={clsx(styles.modalHeader, {
                        [styles.largeHeader]: headerSize === 'large',
                        [styles.mediumHeader]: headerSize === 'medium',
                        [styles.smallHeader]: headerSize === 'small',
                    })}
                >
                    <h2>{modalName}</h2>
                    <button onClick={onClose} className={styles.closeBtn}>
                        <CloseIcon className={'icon'} />
                    </button>
                </div>
                {content}
            </div>
        </>,
        document.body
    );
};

export default Modal;
