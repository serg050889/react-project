import React from "react";
import { useParams } from "react-router-dom";

const ProfilePage = () => {
    const { id } = useParams();

    return (
        <div
            style={{
                backgroundImage: "url('/images/profile-bg.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
                minHeight: "80vh",
                padding: "40px",
                color: "white",
            }}
        >
            <h1>👤 Профіль користувача {id}</h1>
            <p>Тут буде інформація про користувача.</p>
        </div>
    );
};

export default ProfilePage;