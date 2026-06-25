import { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api'; // Le fichier axios que l'on a créé au début

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // Au chargement de l'application, on vérifie s'il y a déjà un token en mémoire
    useEffect(() => {
        const checkLoggedIn = async () => {
            const token = localStorage.getItem('token');
            const storedUser = localStorage.getItem('user');
            
            if (token && storedUser) {
                // On restaure l'utilisateur depuis le stockage local
                setUser(JSON.parse(storedUser));
                // Optionnel : On pourrait faire un appel API '/me' pour vérifier que le token est toujours valide
            }
            setLoading(false);
        };
        checkLoggedIn();
    }, []);

    // Fonction de Connexion
    const login = async (email, password) => {
        try {
            const response = await api.post('/auth/login', { email, password });
            const { token, user: userData } = response.data;

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(userData));
            
            setUser(userData);
            return { success: true, role: userData.role };
        } catch (error) {
            return { 
                success: false, 
                message: error.response?.data?.message || "Erreur de connexion." 
            };
        }
    };

    // Fonction d'Inscription / Réclamation Étudiant
    const register = async (userData) => {
        try {
            const response = await api.post('/auth/register', userData);
            return { success: true, message: response.data.message };
        } catch (error) {
            return { 
                success: false, 
                message: error.response?.data?.message || "Erreur d'inscription." 
            };
        }
    };

    // Fonction de Déconnexion
    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);