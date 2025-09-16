import React from "react";
import ReactDOM from "react-dom/client";
import AppRouter from "./app/router/AppRouter";
import StoreProvider from "./app/providers/StoreProvider";

ReactDOM.createRoot(document.getElementById("root")).render(
    <React.StrictMode>
        <StoreProvider>
            <AppRouter />
        </StoreProvider>
    </React.StrictMode>
);