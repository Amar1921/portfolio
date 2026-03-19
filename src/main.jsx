import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "@/redux/store";
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import '@/styles/app.css';
import "./i18n";
import App from "@/App";

// Supprimer le préloader immédiatement après le rendu React
const removePreloader = () => {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            if (preloader.parentNode) {
                preloader.remove();
            }
        }, 500);
    }
};

const rootElement = document.getElementById("root");

if (!rootElement) {
    throw new Error("L'élément root n'a pas été trouvé dans le DOM");
}

const root = createRoot(rootElement);

if (!root){
    throw new Error("Impossible de créer la racine React");
}

// Rendre l'application
root.render(
    <React.StrictMode>
        <Provider store={store}>
            <BrowserRouter>
                <App />
            </BrowserRouter>
        </Provider>
    </React.StrictMode>
);

// Supprimer le préloader dès que possible
// Utiliser setTimeout avec 0 permet d'exécuter après le rendu initial
setTimeout(removePreloader, 100);