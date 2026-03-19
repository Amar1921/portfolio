import {configureStore} from '@reduxjs/toolkit';
import {uiReducer} from "./features/uiSlice.js";
import storageSession from "redux-persist/lib/storage/session"; // Utilisation de sessionStorage
import {combineReducers} from "redux";
import dashboardSlice from "@/redux/features/dashboardSlice.js";

const rootReducer = combineReducers({
    ui: uiReducer,               // Idem
    dashboard: dashboardSlice,
});

// Configuration de redux-persist
const persistConfig = {
    key: "root",
    storage: storageSession,
   // whitelist: [ "ui", "visitor","uiDashboard"], // Correspond aux noms dans combineReducers
    blacklist: ['authSlice'] // On ne persiste pas les états loading/error
};


// Création du store
export const store = configureStore({
    reducer: rootReducer,
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                ignoredActions: ['persist/PERSIST'], // Ignore les actions de persist
            },
        }),
});

// Création du persistor
