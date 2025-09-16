import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../../../entities/user/model/userSlice";

const Header = () => {
    const { isAuth, user } = useSelector((state) => state.user);
    const dispatch = useDispatch();

    return (
        <header
            style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "10px 20px",
                background: "#f8f8f8",
                borderBottom: "1px solid #ddd",
            }}
        >

            <div>
                <Link to="/" style={{ textDecoration: "none", fontWeight: "bold", fontSize: "20px" }}>
                    🔮 Нумерологія
                </Link>
            </div>


            <nav style={{ display: "flex", gap: "20px" }}>
                <Link to="/articles">📚 Статті</Link>
            </nav>


            <div>
                {isAuth ? (
                    <>
                        <span style={{ marginRight: "10px" }}>👤 {user.username}</span>
                        <button
                            onClick={() => dispatch(logout())}
                            style={{
                                background: "red",
                                color: "white",
                                border: "none",
                                padding: "5px 10px",
                                cursor: "pointer",
                            }}
                        >
                            Вийти
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" style={{ marginRight: "10px" }}>
                            Вхід
                        </Link>
                        <Link to="/register">Реєстрація</Link>
                    </>
                )}
            </div>
        </header>
    );
};

export default Header;