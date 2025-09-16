import React from "react";

const Button = ({ children, onClick, type = "button", variant = "primary", disabled }) => {
    const classes = `btn btn-${variant} ${disabled ? "btn-disabled" : ""}`;
    return (
        <button type={type} onClick={onClick} className={classes} disabled={disabled}>
            {children}
        </button>
    );
};

export default Button;