// services/formationService.js
import axios from 'axios';

const API_BASE_URL = import.meta.env.BASE_URL; // Adaptez selon votre API

const formationService = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Interceptor pour ajouter le token d'authentification si nécessaire
formationService.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('authToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export default {
    getAll() {
        return formationService.get('/formations');
    },

    getById(id) {
        return formationService.get(`/formations/${id}`);
    },

    create(formationData) {
        return formationService.post('/formations', formationData);
    },

    update(id, formationData) {
        return formationService.put(`/formations/${id}`, formationData);
    },

    delete(id) {
        return formationService.delete(`/formations/${id}`);
    },

    // Pour l'upload d'images si nécessaire
    uploadImage(formationId, imageData) {
        const formData = new FormData();
        formData.append('image', imageData);
        return formationService.post(`/formations/${id}/images`, formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
    }
};