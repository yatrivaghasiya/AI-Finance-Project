"use client";
import { createContext, useContext, useState, useEffect } from "react";
const AuthContext = createContext(undefined);
export function AuthProvider({ children }) {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null);
    useEffect(() => {
        // Check if user is already authenticated
        const authStatus = localStorage.getItem("financeAppAuth");
        const userData = localStorage.getItem("financeAppUser");
        if (authStatus === "true" && userData) {
            setIsAuthenticated(true);
            setUser(JSON.parse(userData));
        }
    }, []);
    const login = (username, password, twoFactorCode) => {
        // Simple authentication - in real app, this would be server-side
        if (username === "admin" && password === "finance123" && twoFactorCode === "123456") {
            const userData = {
                name: username.charAt(0).toUpperCase() + username.slice(1),
                username: username,
            };
            setIsAuthenticated(true);
            setUser(userData);
            localStorage.setItem("financeAppAuth", "true");
            localStorage.setItem("financeAppUser", JSON.stringify(userData));
            return true;
        }
        return false;
    };
    const updateUser = (updates) => {
        if (user) {
            const updatedUser = Object.assign(Object.assign({}, user), updates);
            setUser(updatedUser);
            localStorage.setItem("financeAppUser", JSON.stringify(updatedUser));
        }
    };
    const logout = () => {
        setIsAuthenticated(false);
        setUser(null);
        localStorage.removeItem("financeAppAuth");
        localStorage.removeItem("financeAppUser");
    };
    return (<AuthContext.Provider value={{ isAuthenticated, login, logout, user, updateUser }}>{children}</AuthContext.Provider>);
}
export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
//# sourceMappingURL=auth-provider.js.map