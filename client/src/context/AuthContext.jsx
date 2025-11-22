import React, {createContext, useState, useEffect} from "react";
import authService from '../services/authService';

export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [user, setUser] = useState(null);
    const[loading, setLoading] = useState(true);

    useEffect(() => {
        const currentUser = authService.getCurrentUser();
        setUser(currentUser);
        setLoading(false);
    }, []);

    const login = async (credentials) => {
        const userData = await authService.login(credentials);
        localStorage.setItem("user", JSON.stringify(userData)); // FIX
        setUser(userData);
        return userData;
    };

    const register = async (userData) => {
        const newUser = await authService.register(userData);
        localStorage.setItem("user", JSON.stringify(newUser)); // FIX
        setUser(newUser);
        return newUser;
    };

    const logout = () => {
        localStorage.removeItem("user"); // FIX
        authService.logout();
        setUser(null)
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, loading }}>
            {children}
        </AuthContext.Provider>
    );
};
