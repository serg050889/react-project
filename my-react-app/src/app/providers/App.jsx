import React from "react";
import { BrowserRouter } from "react-router-dom";
import AppRouter from "./router/AppRouter";
import Header from "../widgets/header/ui/Header";
import Footer from "../widgets/footer/ui/Footer";

const App = () => {
    return (
        <BrowserRouter>
            <Header />
            <main>
                <AppRouter />
            </main>
            <Footer />
        </BrowserRouter>
    );
};

export default App;