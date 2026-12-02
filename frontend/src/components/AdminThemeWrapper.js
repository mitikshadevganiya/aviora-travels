import React from "react";
import { useAdminTheme } from "./AdminThemeContext";

function AdminThemeWrapper({ children }) {

    const { darkMode } = useAdminTheme();

    return (
        <div className={darkMode ? "admin-dark" : "admin-light"}>
            {children}
        </div>
    );
}

export default AdminThemeWrapper;