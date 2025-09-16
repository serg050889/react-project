import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../../../entities/user/model/userSlice";
import { useNavigate } from "react-router-dom";

const RegisterPage = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        const mockUser = { id: Date.now(), name, email };
        dispatch(login(mockUser));
        navigate(`/profile/${mockUser.id}`);
    };

    return (
        <div
            style={{
                backgroundImage: "url('/images/auth-bg.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "80vh",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
            }}
        >
            <div
                style={{
                    backgroundColor: "rgba(0, 0, 0, 0.6)",
                    padding: "30px",
                    borderRadius: "10px",
                    color: "white",
                    width: "350px",
                }}
            >
                <h1>📝 Реєстрація</h1>
                <form onSubmit={handleSubmit}>
                    <div style={{ marginBottom: "10px" }}>
                        <label>Ім'я:</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            style={{ width: "95%", padding: "8px", marginTop: "5px" }}
                        />
                    </div>
                    <div style={{ marginBottom: "10px" }}>
                        <label>Email:</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            style={{ width: "95%", padding: "8px", marginTop: "5px" }}
                        />
                    </div>
                    <div style={{ marginBottom: "10px" }}>
                        <label>Пароль:</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            style={{ width: "95%", padding: "8px", marginTop: "5px" }}
                        />
                    </div>
                    <button
                        type="submit"
                        style={{
                            width: "100%",
                            padding: "10px",
                            background: "#4cafef",
                            border: "none",
                            borderRadius: "5px",
                            color: "white",
                            cursor: "pointer",
                            marginTop: "10px",
                        }}
                    >
                        Зареєструватися
                    </button>
                </form>
            </div>
        </div>
    );
};

export default RegisterPage;