import React from "react";

const ConfirmModal = ({ isOpen, onClose, onConfirm, message }) => {
    if (!isOpen) return null;

    return (
        <div
            style={{
                position: "fixed",
                inset: 0,
                backgroundColor: "rgba(0,0,0,0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
        >
            <div
                style={{
                    background: "white",
                    padding: "20px",
                    borderRadius: "10px",
                    width: "300px",
                    textAlign: "center",
                }}
            >
                <p style={{ color: '#000' }}>{message}</p>
                <div style={{ marginTop: "15px" }}>
                    <button
                        onClick={onConfirm}
                        style={{
                            marginRight: "10px",
                            background: "red",
                            color: "white",
                            border: "none",
                            padding: "6px 12px",
                            cursor: "pointer",
                        }}
                    >
                        Видалити
                    </button>
                    <button
                        onClick={onClose}
                        style={{
                            background: "gray",
                            color: "white",
                            border: "none",
                            padding: "6px 12px",
                            cursor: "pointer",
                        }}
                    >
                        Відміна
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ConfirmModal;