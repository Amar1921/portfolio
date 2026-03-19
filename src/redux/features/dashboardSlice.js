// store/slices/dashboardSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const currentLangue = localStorage.getItem('langue') ? localStorage.getItem('langue') : 'fr'
const PER_PAGE = 6;

// État initial
const initialState = {
    data: null,
    langue: currentLangue,
    count: 0,
    page: 1,
    langues: [
        {name: 'fr', flag: 'fr'},
        {name: 'en', flag: 'en'},
        {name: 'it', flag: 'it'},
    ],
    loading: false,
    error: null,
    lastFetched: null,
    rateLimiter: {
        state: false,
        maxRequests: 10,
        message: "",
        timeLeft: parseInt(localStorage.getItem('cooldownTimeLeft')) || 0,
        blockedUntil: localStorage.getItem('blockedUntil') || null
    },
};

// URL de base de votre API (à ajuster selon votre configuration)
const API_BASE_URL = import.meta.env.VITE_BASE_URL || 'http://localhost:8000';

// Action asynchrone pour récupérer toutes les données du dashboard
export const getDashboardData = createAsyncThunk(
    'dashboard/getData',
    async (_, { rejectWithValue }) => {
        try {
            const response = await axios.get(`${API_BASE_URL}/portfolio`, {
                headers: {
                    'Content-Type': 'application/json',
                }
            });
            return response.data;
        } catch (error) {
            // Gestion spécifique de l'erreur 429
            if (error.response?.status === 429) {
                // Calculer le temps de blocage (3 minutes = 180 secondes)
                const blockedUntil = new Date(Date.now() + 180000).toISOString();
                localStorage.setItem('blockedUntil', blockedUntil);
                localStorage.setItem('cooldownTimeLeft', '180');

                return rejectWithValue({
                    status: 429,
                    message: error.response?.data?.message || 'Trop de requêtes',
                    blockedUntil: blockedUntil,
                    timeLeft: 180
                });
            }
            return rejectWithValue({
                status: error.response?.status,
                message: error.response?.data?.message || 'Erreur lors du chargement des données'
            });
        }
    }
);

// Création du slice
const dashboardSlice = createSlice({
    name: 'dashboard',
    initialState,
    reducers: {
        // Réinitialiser l'état du dashboard
        resetDashboard: (state) => {
            state.data = null;
            state.loading = false;
            state.error = null;
            state.lastFetched = null;
            state.rateLimiter.state = false;
        },
        // Effacer les erreurs
        clearError: (state) => {
            state.error = null;
            state.rateLimiter.state = false;
        },
        setLangue: (state, action) => {
            state.langue = action.payload;
            localStorage.setItem('langue', action.payload)
        },
        setCount: (state, action) => {
            state.count = action.payload;
        },
        setPage: (state, action) => {
            state.page = action.payload;
        },
        updateRateLimiter: (state, action) => {
            state.rateLimiter = {
                ...state.rateLimiter,
                ...action.payload
            };
        },
        clearRateLimiter: (state) => {
            state.rateLimiter = {
                state: false,
                maxRequests: 10,
                message: "",
                timeLeft: 0,
                blockedUntil: null
            };
            localStorage.removeItem('blockedUntil');
            localStorage.removeItem('cooldownTimeLeft');
        }
    },
    extraReducers: (builder) => {
        builder
            // Gestion de getDashboardData
            .addCase(getDashboardData.pending, (state) => {
                // Vérifier si on est encore en période de blocage
                const blockedUntil = localStorage.getItem('blockedUntil');
                if (blockedUntil && new Date(blockedUntil) > new Date()) {
                    const timeLeft = Math.ceil((new Date(blockedUntil) - new Date()) / 1000);
                    state.rateLimiter = {
                        ...state.rateLimiter,
                        state: true,
                        timeLeft: timeLeft,
                        blockedUntil: blockedUntil
                    };
                    state.loading = false;
                } else {
                    state.loading = true;
                    state.error = null;
                    if (blockedUntil) {
                        localStorage.removeItem('blockedUntil');
                        localStorage.removeItem('cooldownTimeLeft');
                    }
                }
            })
            .addCase(getDashboardData.fulfilled, (state, action) => {
                state.loading = false;
                state.data = action.payload;
                state.lastFetched = new Date().toISOString();
                state.error = null;
                state.rateLimiter.state = false;
                localStorage.removeItem('blockedUntil');
                localStorage.removeItem('cooldownTimeLeft');
            })
            .addCase(getDashboardData.rejected, (state, action) => {
                state.loading = false;

                if (action.payload?.status === 429) {
                    state.rateLimiter = {
                        ...state.rateLimiter,
                        state: true,
                        message: action.payload.message,
                        timeLeft: action.payload.timeLeft,
                        blockedUntil: action.payload.blockedUntil
                    };
                    state.error = null;
                } else {
                    state.error = action.payload?.message || 'Une erreur est survenue';
                    state.rateLimiter.state = false;
                }
            });
    }
});

// Export des actions
export const {
    resetDashboard,
    setCount,
    setPage,
    setLangue,
    clearError,
    updateRateLimiter,
    clearRateLimiter
} = dashboardSlice.actions;

// Sélecteurs (selectors)
export const selectDashboardData = (state) => state.dashboard.data;
export const selectDashboardLoading = (state) => state.dashboard.loading;
export const selectDashboardError = (state) => state.dashboard.error;
export const selectDashboardLastFetched = (state) => state.dashboard.lastFetched;
export const selectRateLimiter = (state) => state.dashboard.rateLimiter;

// Sélecteurs spécifiques pour accéder aux différentes parties des données
export const selectUserInfo = (state) => ({
    id: state.dashboard.data?.id,
    email: state.dashboard.data?.email,
    firstname: state.dashboard.data?.firstname,
    lastname: state.dashboard.data?.lastname,
    telephone: state.dashboard.data?.telephone,
    roles: state.dashboard.data?.roles,
    logCount: state.dashboard.data?.logCount,
    createdAt: state.dashboard.data?.createdAt,
    updatedAt: state.dashboard.data?.updatedAt,
    isActif: state.dashboard.data?.isActif,
    isBlocked: state.dashboard.data?.isBlocked,
    blockedUntil: state.dashboard.data?.blockedUntil
});

export const selectProjects = (state) => state.dashboard.data?.projects || [];
export const selectDisplayedProjects = (state) =>
    state.dashboard.data?.projects?.filter(project => project.is_displayed) || [];

export const selectFormations = (state) => state.dashboard.data?.formations || [];
export const selectSkills = (state) => state.dashboard.data?.skylls || [];
export const selectExperiences = (state) => state.dashboard.data?.experiences || [];

// Sélecteur pour obtenir les certifications d'une formation spécifique
export const selectFormationCertificats = (formationId) => (state) => {
    const formation = state.dashboard.data?.formations?.find(f => f.id === formationId);
    return formation?.certificats || [];
};

// Export du reducer
export default dashboardSlice.reducer;