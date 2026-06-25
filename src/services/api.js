import axios from 'axios';

// On configure l'URL de base de ton Backend Node.js
const api = axios.create({
    baseURL: 'http://localhost:5000/api', 
});

// Intercepteur : Avant chaque requête envoyée au backend, on vérifie si l'utilisateur 
// a un Token de connexion, et on l'injecte dans les en-têtes (Headers) de sécurité.
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export default api;