import React, { createContext, useContext, useState } from "react";

const AdminThemeContext = createContext(null);

export function AdminThemeProvider({ children }) {

    const [darkMode, setDarkMode] = useState(() => {
        return localStorage.getItem("avioraAdminTheme") === "dark";
    });

    const toggleDarkMode = () => {

        setDarkMode(prev => {

            const newMode = !prev;

            localStorage.setItem(
                "avioraAdminTheme",
                newMode ? "dark" : "light"
            );

            return newMode;

        });

    };

    return (
        <AdminThemeContext.Provider
            value={{
                darkMode,
                toggleDarkMode
            }}
        >
            {children}
        </AdminThemeContext.Provider>
    );
}

export function useAdminTheme() {
    return useContext(AdminThemeContext);
}
