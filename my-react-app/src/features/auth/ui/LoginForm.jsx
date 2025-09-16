import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../model/authSlice";
import Input from "../../../shared/ui/Input";
import Button from "../../../shared/ui/Button";

const LoginForm = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch();
    const { loading, error } = useSelector((s) => s.auth);

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(loginUser({ email, password }));
    };

    return (
        <form onSubmit={handleSubmit}>
            <Input label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Input label="Пароль" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <Button type="submit" disabled={loading}>Увійти</Button>
            {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
    );
};

export default LoginForm;