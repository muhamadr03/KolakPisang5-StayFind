import { createContext, useContext, useState, useEffect } from 'react';
import api from '../lib/axios';

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const checkAuth = async () => {
        const token = localStorage.getItem('auth_token');
        if (token) {
            try {
                const response = await api.get('/profile');
                setUser(response.data.user);
            } catch (error) {
                console.error("Failed to fetch user profile", error);
                localStorage.removeItem('auth_token');
                setUser(null);
            }
        }
        setLoading(false);
    };

    useEffect(() => {
        checkAuth();
    }, []);

    const login = async (data) => {
        const response = await api.post('/login', data);
        localStorage.setItem('auth_token', response.data.token);
        setUser(response.data.user);
        return response.data;
    };

    const register = async (data) => {
        const response = await api.post('/register', data);
        // Note: Register in our backend might not return token directly, so we might need to login next or if it does, set it.
        // For simplicity, let's just return the response. User can be redirected to login.
        return response.data;
    };

    const logout = async () => {
        try {
            await api.post('/logout');
        } finally {
            localStorage.removeItem('auth_token');
            setUser(null);
        }
    };

    return (
        <AuthContext.Provider value={{ user, setUser, login, register, logout, loading, checkAuth }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
