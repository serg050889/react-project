import React from "react";
import ReactDOM from "react-dom/client";
import { ReduxProvider, ThemeProvider, RouterProvider } from "./providers";
import App from "./App";
import "./styles/index.css";
import "./styles/reset.css";
import "./styles/themes.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <ReduxProvider>
        <ThemeProvider>
            <RouterProvider>
                <App />
            </RouterProvider>
        </ThemeProvider>
    </ReduxProvider>
);