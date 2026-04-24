import { useContext } from "react";
import { ModalContext } from "@stores/ModalContext";

export const useModal = () => {
    const context = useContext(ModalContext);
    if (!context) {
        throw new Error('useModal должен использоваться в ModalProvider');
    }
    return context;
};
