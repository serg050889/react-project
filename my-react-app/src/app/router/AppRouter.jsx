import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import HomePage from "../../pages/home/ui/HomePage";
import LoginPage from "../../pages/auth/ui/LoginPage";
import RegisterPage from "../../pages/auth/ui/RegisterPage";
import ReadArticlePage from "../../pages/article/read/ui/ArticlePage";
import EditArticlePage from "../../pages/article/edit/ui/EditArticlePage";
import ProfilePage from "../../pages/profile/ui/ProfilePage";
import ArticlesPage from "../../pages/article/list/ui/ArticlesPage";
import Layout from "../layout/Layout"; // ✅ подключаем Layout

const AppRouter = () => (
    <Router>
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />
                <Route path="articles" element={<ArticlesPage />} />
                <Route path="articles/:id" element={<ReadArticlePage />} />
                <Route path="articles/edit/:id" element={<EditArticlePage />} />
                <Route path="profile/:id" element={<ProfilePage />} />
                <Route path="*" element={<Navigate to="/" />} />
            </Route>
        </Routes>
    </Router>
);

export default AppRouter;