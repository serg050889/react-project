import React from "react";
import Header from "../../widgets/header/ui/Header";
import Footer from "../../widgets/footer/ui/Footer";
import { Outlet } from "react-router-dom";

const Layout = () => {
    return (
        <div>
            <Header />
            <main style={{ padding: "20px", minHeight: "80vh" }}>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default Layout;