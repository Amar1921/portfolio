import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import "@/styles/app.css";
import "./i18n";
import App from "@/App";

const rootElement = document.getElementById("root");
if (!rootElement) throw new Error("L'élément root n'a pas été trouvé dans le DOM");

createRoot(rootElement).render(
    <React.StrictMode>
        <Provider store={store}>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </Provider>
    </React.StrictMode>
);