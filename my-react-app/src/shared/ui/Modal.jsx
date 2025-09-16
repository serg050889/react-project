import React from "react";

const Modal = ({ isOpen, onClose, title, children }) => {
    if (!isOpen) return null;

    return (
        <div className="modal-overlay">
            <div className="modal">
                <header className="modal-header">
                    <h3>{title}</h3>
                    <button onClick={onClose} className="modal-close">✖</button>
                </header>
                <div className="modal-content">{children}</div>
            </div>
        </div>
    );
};

export default Modal;