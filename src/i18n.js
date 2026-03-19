import i18n from "i18next";
import {initReactI18next} from "react-i18next";
import HttpApi from "i18next-http-backend";
import LanguageDetector from "i18next-browser-languagedetector";

i18n
    .use(HttpApi) // Permet de charger les fichiers JSON
    .use(LanguageDetector) // Détecte la langue du navigateur
    .use(initReactI18next) // Initialise react-i18next
    .init({
        supportedLngs: ["en", "fr", "it"], // Langues supportées
        fallbackLng: "it", // Langue par défaut
        debug: true, // Activer pour voir les logs en dev
        interpolation: {
            escapeValue: false, // React s'occupe déjà de l'échappement des valeurs
        },
        backend: {
            loadPath: "/locales/{{lng}}/translation.json", // Chemin des fichiers de traduction
        },
        detection: {
            order: ["querystring", "cookie", "localStorage", "navigator", "htmlTag"],
            caches: ["cookie", "localStorage"],
        },
        react: {
            useSuspense: false, // Empêche le <Suspense> de se déclencher
        },
    });

export default i18n;
