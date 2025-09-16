import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUserProfile } from "../model/userSlice";

const UserProfile = () => {
    const dispatch = useDispatch();
    const { profile, loading } = useSelector((s) => s.user);

    useEffect(() => {
        dispatch(fetchUserProfile());
    }, [dispatch]);

    if (loading) return <p>Завантаження профілю...</p>;
    if (!profile) return <p>Профіль не знайдено</p>;

    return (
        <div>
            <h2>{profile.username}</h2>
            <p>Email: {profile.email}</p>
            <p>Нумерологічне число: {profile.numerologyNumber}</p>
        </div>
    );
};

export default UserProfile;