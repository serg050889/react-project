import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../model/authSlice";
import Input from "../../../shared/ui/Input";
import Button from "../../../shared/ui/Button";

const RegisterForm = () => {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch();
    const { loading, error } = useSelector((s) => s.auth);

    const handleSubmit = (e) => {
        e.preventDefault();
        dispatch(registerUser({ username, email, password }));
    };

    return (
        <form onSubmit={handleSubmit}>
            <Input label="Ім'я користувача" value={username} onChange={(e) => setUsername(e.target.value)} />
            <Input label="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <Input label="Пароль" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
            <Button type="submit" disabled={loading}>Зареєструватися</Button>
            {error && <p style={{ color: "red" }}>{error}</p>}
        </form>
    );
};

export default RegisterForm;