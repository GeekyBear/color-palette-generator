import React from "react";

type ToastProps = {
    message: string;
    show: boolean;
};

const Toast: React.FC<ToastProps> = ({ message, show }) => {
    return show ? (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-6 py-3 rounded shadow-lg z-[200] text-sm animate-fade-in">
            {message}
        </div>
    ) : null;
};

export default Toast;
