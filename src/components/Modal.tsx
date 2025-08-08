import React from "react";

interface ModalProps {
    open: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
}

const Modal: React.FC<ModalProps> = ({ open, onClose, title, children }) => {
    if (!open) return null;
    return (
        <div className="fixed inset-0 z-[300] flex items-center justify-center bg-black bg-opacity-50 animate-fade-in">
            <div className="bg-[#23263a] rounded-2xl shadow-xl p-6 w-full max-w-md relative">
                <button
                    onClick={onClose}
                    className="absolute top-3 right-3 text-gray-400 hover:text-white text-2xl font-bold"
                    aria-label="Close modal"
                >
                    ×
                </button>
                {title && <h2 className="text-xl font-bold mb-4 text-white">{title}</h2>}
                <div>{children}</div>
            </div>
        </div>
    );
};

export default Modal;
