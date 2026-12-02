import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAdminTheme } from "./AdminThemeContext";

import {
    FiHome,
    FiUsers,
    FiMapPin,
    FiPackage,
    FiCalendar,
    FiSettings,
    FiCreditCard,
    FiUser,
    FiShield,
    FiMoon,
    FiBell,
    FiBriefcase,
    FiSliders,
    FiLogOut,
    FiCheck,
    FiSun,
    FiLock,
    FiMail,
    FiPhone,
    FiGlobe,
    FiSave,
    FiAlertTriangle
} from "react-icons/fi";

import { FaPlane, FaChartLine } from "react-icons/fa";

import "./Settings.css";
import AdminSidebar from "./AdminSidebar";


function Settings() {

    /* =====================================================
       ACTIVE SETTINGS SECTION
    ===================================================== */

    const [activeSection, setActiveSection] = useState("account");
const { darkMode, toggleDarkMode } = useAdminTheme();

    /* =====================================================
       PROFILE
    ===================================================== */

    const [profile, setProfile] = useState(() => {

        const savedProfile = localStorage.getItem(
            "avioraAdminProfile"
        );

        return savedProfile
            ? JSON.parse(savedProfile)
            : {
                name: "Admin",
                email: "admin@aviora.com",
                phone: "",
                role: "Administrator"
            };
    });


    /* =====================================================
       NOTIFICATIONS
    ===================================================== */

    const [notifications, setNotifications] = useState(() => {

        const savedNotifications =
            localStorage.getItem("avioraAdminNotifications");

        return savedNotifications
            ? JSON.parse(savedNotifications)
            : {
                bookings: true,
                payments: true,
                users: true,
                system: true
            };
    });


    /* =====================================================
       BUSINESS SETTINGS
    ===================================================== */

    const [business, setBusiness] = useState(() => {

        const savedBusiness =
            localStorage.getItem("avioraBusinessSettings");

        return savedBusiness
            ? JSON.parse(savedBusiness)
            : {
                companyName: "AVIORA Travels",
                email: "support@aviora.com",
                phone: "",
                currency: "INR (₹)",
                timezone: "Asia/Kolkata"
            };
    });


    /* =====================================================
       SECURITY
    ===================================================== */

    const [twoFactor, setTwoFactor] = useState(false);
    const [loginAlerts, setLoginAlerts] = useState(true);

    const [currentPassword, setCurrentPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");


    /* =====================================================
       SAVE MESSAGE
    ===================================================== */

    const [saveMessage, setSaveMessage] = useState("");


    /* =====================================================
       APPLY DARK MODE
    ===================================================== */

    useEffect(() => {

        localStorage.setItem(
            "avioraAdminTheme",
            darkMode ? "dark" : "light"
        );

    }, [darkMode]);


    /* =====================================================
       HANDLE PROFILE INPUT
    ===================================================== */

    const handleProfileChange = (e) => {

        const { name, value } = e.target;

        setProfile((prev) => ({
            ...prev,
            [name]: value
        }));
    };


    /* =====================================================
       HANDLE BUSINESS INPUT
    ===================================================== */

    const handleBusinessChange = (e) => {

        const { name, value } = e.target;

        setBusiness((prev) => ({
            ...prev,
            [name]: value
        }));
    };


    /* =====================================================
       SAVE PROFILE
    ===================================================== */

    const saveProfile = () => {

        localStorage.setItem(
            "avioraAdminProfile",
            JSON.stringify(profile)
        );

        showSaveMessage("Profile settings saved successfully.");
    };


    /* =====================================================
       SAVE BUSINESS SETTINGS
    ===================================================== */

    const saveBusiness = () => {

        localStorage.setItem(
            "avioraBusinessSettings",
            JSON.stringify(business)
        );

        showSaveMessage("Business settings saved successfully.");
    };


    /* =====================================================
       SAVE NOTIFICATIONS
    ===================================================== */

    const saveNotifications = () => {

        localStorage.setItem(
            "avioraAdminNotifications",
            JSON.stringify(notifications)
        );

        showSaveMessage(
            "Notification preferences saved successfully."
        );
    };


    /* =====================================================
       SAVE MESSAGE
    ===================================================== */

    const showSaveMessage = (message) => {

        setSaveMessage(message);

        setTimeout(() => {
            setSaveMessage("");
        }, 3000);
    };


    /* =====================================================
       CHANGE PASSWORD
       Front-end validation for now.
       Actual DB password change can be connected later.
    ===================================================== */

    const handlePasswordChange = () => {

        if (!currentPassword || !newPassword || !confirmPassword) {

            showSaveMessage(
                "Please fill in all password fields."
            );

            return;
        }

        if (newPassword.length < 6) {

            showSaveMessage(
                "New password must contain at least 6 characters."
            );

            return;
        }

        if (newPassword !== confirmPassword) {

            showSaveMessage(
                "New password and confirmation do not match."
            );

            return;
        }

        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");

        showSaveMessage(
            "Password details validated successfully."
        );
    };


    /* =====================================================
       RESET LOCAL PREFERENCES
    ===================================================== */

    const resetPreferences = () => {

        localStorage.removeItem("avioraAdminProfile");
        localStorage.removeItem("avioraAdminNotifications");
        localStorage.removeItem("avioraBusinessSettings");

        setProfile({
            name: "Admin",
            email: "admin@aviora.com",
            phone: "",
            role: "Administrator"
        });

        setNotifications({
            bookings: true,
            payments: true,
            users: true,
            system: true
        });

        setBusiness({
            companyName: "AVIORA Travels",
            email: "support@aviora.com",
            phone: "",
            currency: "INR (₹)",
            timezone: "Asia/Kolkata"
        });

        showSaveMessage(
            "Local preferences have been reset."
        );
    };


    /* =====================================================
       SETTINGS MENU
    ===================================================== */

    const settingsMenu = [

        {
            id: "account",
            icon: <FiUser />,
            title: "Account",
            description: "Profile information"
        },

        {
            id: "security",
            icon: <FiShield />,
            title: "Security",
            description: "Password & protection"
        },

        {
            id: "appearance",
            icon: <FiMoon />,
            title: "Appearance",
            description: "Theme & display"
        },

        {
            id: "notifications",
            icon: <FiBell />,
            title: "Notifications",
            description: "Alerts & updates"
        },

        {
            id: "business",
            icon: <FiBriefcase />,
            title: "Business",
            description: "Company preferences"
        },

        {
            id: "preferences",
            icon: <FiSliders />,
            title: "Preferences",
            description: "System preferences"
        }
    ];


    return (

        <div
            className={`avi-set-page ${darkMode ? "avi-set-dark" : ""
                }`}
        >
                <AdminSidebar/>
            {/* =====================================================
                SETTINGS MAIN AREA
            ===================================================== */}

            <main className="avi-set-main">


                {/* HEADER */}

                <header className="avi-set-header">

                    <div>

                        <div className="avi-set-breadcrumb">
                            AVIORA
                            <span>/</span>
                            Settings
                        </div>

                        <h1>
                            Settings
                        </h1>

                        <p>
                            Manage your account, security,
                            appearance and system preferences.
                        </p>

                    </div>


                    {/* SAVE STATUS */}

                    {saveMessage && (

                        <div className="avi-set-save-message">

                            <FiCheck />

                            <span>
                                {saveMessage}
                            </span>

                        </div>

                    )}

                </header>


                {/* SETTINGS LAYOUT */}

                <div className="avi-set-layout">


                    {/* SETTINGS INNER MENU */}

                    <aside className="avi-set-menu">

                        <div className="avi-set-menu-title">
                            SETTINGS
                        </div>


                        {settingsMenu.map((item) => (

                            <button
                                key={item.id}
                                type="button"
                                className={`avi-set-menu-item ${activeSection === item.id
                                    ? "avi-set-menu-active"
                                    : ""
                                    }`}
                                onClick={() =>
                                    setActiveSection(item.id)
                                }
                            >

                                <div className="avi-set-menu-icon">
                                    {item.icon}
                                </div>


                                <div className="avi-set-menu-text">

                                    <strong>
                                        {item.title}
                                    </strong>

                                    <span>
                                        {item.description}
                                    </span>

                                </div>

                            </button>

                        ))}

                    </aside>


                    {/* SETTINGS CONTENT */}

                    <section className="avi-set-content">


                        {/* =================================================
                            ACCOUNT
                        ================================================= */}

                        {activeSection === "account" && (

                            <div className="avi-set-section">

                                <div className="avi-set-section-heading">

                                    <div>
                                        <span className="avi-set-kicker">
                                            ACCOUNT
                                        </span>

                                        <h2>
                                            Admin Profile
                                        </h2>

                                        <p>
                                            Manage your administrator
                                            account information.
                                        </p>
                                    </div>

                                    <div className="avi-set-heading-icon">
                                        <FiUser />
                                    </div>

                                </div>


                                <div className="avi-set-profile-card">

                                    <div className="avi-set-avatar-large">
                                        A
                                    </div>

                                    <div>

                                        <h3>
                                            {profile.name || "Admin"}
                                        </h3>

                                        <p>
                                            {profile.role}
                                        </p>

                                        <span>
                                            Administrator account
                                        </span>

                                    </div>

                                </div>


                                <div className="avi-set-form-grid">

                                    <div className="avi-set-field">

                                        <label>
                                            Full Name
                                        </label>

                                        <div className="avi-set-input-wrap">

                                            <FiUser />

                                            <input
                                                type="text"
                                                name="name"
                                                value={profile.name}
                                                onChange={
                                                    handleProfileChange
                                                }
                                                placeholder="Enter your name"
                                            />

                                        </div>

                                    </div>


                                    <div className="avi-set-field">

                                        <label>
                                            Email Address
                                        </label>

                                        <div className="avi-set-input-wrap">

                                            <FiMail />

                                            <input
                                                type="email"
                                                name="email"
                                                value={profile.email}
                                                onChange={
                                                    handleProfileChange
                                                }
                                                placeholder="Enter email address"
                                            />

                                        </div>

                                    </div>


                                    <div className="avi-set-field">

                                        <label>
                                            Phone Number
                                        </label>

                                        <div className="avi-set-input-wrap">

                                            <FiPhone />

                                            <input
                                                type="tel"
                                                name="phone"
                                                value={profile.phone}
                                                onChange={
                                                    handleProfileChange
                                                }
                                                placeholder="Enter phone number"
                                            />

                                        </div>

                                    </div>


                                    <div className="avi-set-field">

                                        <label>
                                            Account Role
                                        </label>

                                        <div className="avi-set-input-wrap">

                                            <FiShield />

                                            <input
                                                type="text"
                                                value={profile.role}
                                                readOnly
                                            />

                                        </div>

                                    </div>

                                </div>


                                <div className="avi-set-action-row">

                                    <button
                                        type="button"
                                        className="avi-set-primary-btn"
                                        onClick={saveProfile}
                                    >
                                        <FiSave />
                                        Save Changes
                                    </button>

                                </div>

                            </div>

                        )}


                        {/* =================================================
                            SECURITY
                        ================================================= */}

                        {activeSection === "security" && (

                            <div className="avi-set-section">

                                <div className="avi-set-section-heading">

                                    <div>

                                        <span className="avi-set-kicker">
                                            SECURITY
                                        </span>

                                        <h2>
                                            Account Security
                                        </h2>

                                        <p>
                                            Keep your administrator
                                            account protected.
                                        </p>

                                    </div>

                                    <div className="avi-set-heading-icon">
                                        <FiShield />
                                    </div>

                                </div>


                                <div className="avi-set-security-card">

                                    <div className="avi-set-card-title">

                                        <div className="avi-set-card-icon">
                                            <FiLock />
                                        </div>

                                        <div>

                                            <h3>
                                                Change Password
                                            </h3>

                                            <p>
                                                Update your account
                                                password regularly.
                                            </p>

                                        </div>

                                    </div>


                                    <div className="avi-set-form-grid">

                                        <div className="avi-set-field">

                                            <label>
                                                Current Password
                                            </label>

                                            <input
                                                type="password"
                                                value={currentPassword}
                                                onChange={(e) =>
                                                    setCurrentPassword(
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Current password"
                                            />

                                        </div>


                                        <div className="avi-set-field">

                                            <label>
                                                New Password
                                            </label>

                                            <input
                                                type="password"
                                                value={newPassword}
                                                onChange={(e) =>
                                                    setNewPassword(
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="New password"
                                            />

                                        </div>


                                        <div className="avi-set-field">

                                            <label>
                                                Confirm Password
                                            </label>

                                            <input
                                                type="password"
                                                value={confirmPassword}
                                                onChange={(e) =>
                                                    setConfirmPassword(
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Confirm new password"
                                            />

                                        </div>

                                    </div>


                                    <button
                                        type="button"
                                        className="avi-set-primary-btn"
                                        onClick={handlePasswordChange}
                                    >
                                        <FiLock />
                                        Update Password
                                    </button>

                                </div>


                                <div className="avi-set-option-card">

                                    <div className="avi-set-option-info">

                                        <div className="avi-set-option-icon">
                                            <FiShield />
                                        </div>

                                        <div>

                                            <h3>
                                                Two-Factor Authentication
                                            </h3>

                                            <p>
                                                Add an additional layer
                                                of security to your admin
                                                account.
                                            </p>

                                        </div>

                                    </div>


                                    <button
                                        type="button"
                                        className={`avi-set-toggle ${twoFactor
                                            ? "avi-set-toggle-on"
                                            : ""
                                            }`}
                                        onClick={() =>
                                            setTwoFactor(!twoFactor)
                                        }
                                    >

                                        <span></span>

                                    </button>

                                </div>


                                <div className="avi-set-option-card">

                                    <div className="avi-set-option-info">

                                        <div className="avi-set-option-icon">
                                            <FiBell />
                                        </div>

                                        <div>

                                            <h3>
                                                Login Alerts
                                            </h3>

                                            <p>
                                                Receive alerts when your
                                                admin account is accessed.
                                            </p>

                                        </div>

                                    </div>


                                    <button
                                        type="button"
                                        className={`avi-set-toggle ${loginAlerts
                                            ? "avi-set-toggle-on"
                                            : ""
                                            }`}
                                        onClick={() =>
                                            setLoginAlerts(!loginAlerts)
                                        }
                                    >

                                        <span></span>

                                    </button>

                                </div>

                            </div>

                        )}


                        {/* =================================================
                            APPEARANCE
                        ================================================= */}

                        {activeSection === "appearance" && (

                            <div className="avi-set-section">

                                <div className="avi-set-section-heading">

                                    <div>

                                        <span className="avi-set-kicker">
                                            APPEARANCE
                                        </span>

                                        <h2>
                                            Theme & Appearance
                                        </h2>

                                        <p>
                                            Customize how your Aviora
                                            admin panel looks.
                                        </p>

                                    </div>

                                    <div className="avi-set-heading-icon">
                                        {darkMode
                                            ? <FiMoon />
                                            : <FiSun />
                                        }
                                    </div>

                                </div>


                                <div className="avi-set-theme-card">

                                    <div className="avi-set-theme-preview">

                                        <div className="avi-set-preview-sidebar">

                                            <div className="avi-set-preview-logo">
                                                <FaPlane />
                                            </div>

                                            <div></div>
                                            <div></div>
                                            <div></div>
                                            <div></div>

                                        </div>


                                        <div className="avi-set-preview-content">

                                            <div className="avi-set-preview-top">
                                                <span></span>
                                                <span></span>
                                            </div>

                                            <div className="avi-set-preview-card">
                                                <span></span>
                                                <span></span>
                                                <span></span>
                                            </div>

                                        </div>

                                    </div>


                                    <div className="avi-set-theme-info">

                                        <div>

                                            <span className="avi-set-kicker">
                                                CURRENT THEME
                                            </span>

                                            <h3>
                                                {darkMode
                                                    ? "Luxury Dark"
                                                    : "Classic Light"
                                                }
                                            </h3>

                                            <p>
                                                {darkMode
                                                    ? "A refined dark interface using Aviora's deep green and gold identity."
                                                    : "The original Aviora light interface with a clean luxury travel appearance."
                                                }
                                            </p>

                                        </div>


                                        <button
                                            type="button"
                                            className={`avi-set-theme-toggle ${darkMode
                                                ? "avi-set-theme-toggle-dark"
                                                : ""
                                                }`}
                                            onClick={toggleDarkMode}
                                        >

                                            <div className="avi-set-theme-toggle-icon">

                                                {darkMode
                                                    ? <FiMoon />
                                                    : <FiSun />
                                                }

                                            </div>

                                            <div>

                                                <strong>
                                                    {darkMode
                                                        ? "Dark Mode"
                                                        : "Light Mode"
                                                    }
                                                </strong>

                                                <span>
                                                    Click to switch
                                                </span>

                                            </div>

                                            <div className={`avi-set-toggle ${darkMode ? "active" : ""}`}>
                                                <span></span>
                                            </div>

                                        </button>

                                    </div>

                                </div>


                                <div className="avi-set-info-box">

                                    <FiCheck />

                                    <div>

                                        <strong>
                                            Your theme preference is saved
                                            automatically.
                                        </strong>

                                        <p>
                                            Aviora will remember this
                                            preference when you return
                                            to the admin panel.
                                        </p>

                                    </div>

                                </div>

                            </div>

                        )}


                        {/* =================================================
                            NOTIFICATIONS
                        ================================================= */}

                        {activeSection === "notifications" && (

                            <div className="avi-set-section">

                                <div className="avi-set-section-heading">

                                    <div>

                                        <span className="avi-set-kicker">
                                            NOTIFICATIONS
                                        </span>

                                        <h2>
                                            Notification Preferences
                                        </h2>

                                        <p>
                                            Choose which admin alerts
                                            you want to receive.
                                        </p>

                                    </div>

                                    <div className="avi-set-heading-icon">
                                        <FiBell />
                                    </div>

                                </div>


                                <div className="avi-set-notification-list">


                                    <div className="avi-set-option-card">

                                        <div className="avi-set-option-info">

                                            <div className="avi-set-option-icon">
                                                <FiCalendar />
                                            </div>

                                            <div>

                                                <h3>
                                                    New Bookings
                                                </h3>

                                                <p>
                                                    Get notified whenever
                                                    a new travel booking
                                                    is created.
                                                </p>

                                            </div>

                                        </div>

                                        <button
                                            type="button"
                                            className={`avi-set-toggle ${notifications.bookings ? "active" : ""
                                                }`}
                                            onClick={() =>
                                                setNotifications({
                                                    ...notifications,
                                                    bookings: !notifications.bookings
                                                })
                                            }
                                        >
                                            <span></span>
                                        </button>

                                    </div>


                                    <div className="avi-set-option-card">

                                        <div className="avi-set-option-info">

                                            <div className="avi-set-option-icon">
                                                <FiCreditCard />
                                            </div>

                                            <div>

                                                <h3>
                                                    Payment Updates
                                                </h3>

                                                <p>
                                                    Receive alerts for
                                                    successful and failed
                                                    payments.
                                                </p>

                                            </div>

                                        </div>


                                        <button
                                            type="button"
                                            className={`avi-set-toggle ${notifications.payments ? "active" : ""
                                                }`}
                                            onClick={() =>
                                                setNotifications({
                                                    ...notifications,
                                                    payments:
                                                        !notifications.payments
                                                })
                                            }
                                        >
                                            <span></span>
                                        </button>

                                    </div>


                                    <div className="avi-set-option-card">

                                        <div className="avi-set-option-info">

                                            <div className="avi-set-option-icon">
                                                <FiUsers />
                                            </div>

                                            <div>

                                                <h3>
                                                    New Users
                                                </h3>

                                                <p>
                                                    Get notified when a new
                                                    customer registers.
                                                </p>

                                            </div>

                                        </div>


                                        <button
                                            type="button"
                                            className={`avi-set-toggle ${notifications.users ? "active" : ""
                                                }`}
                                            onClick={() =>
                                                setNotifications({
                                                    ...notifications,
                                                    users:
                                                        !notifications.users
                                                })
                                            }
                                        >
                                            <span></span>
                                        </button>

                                    </div>


                                    <div className="avi-set-option-card">

                                        <div className="avi-set-option-info">

                                            <div className="avi-set-option-icon">
                                                <FiAlertTriangle />
                                            </div>

                                            <div>

                                                <h3>
                                                    System Alerts
                                                </h3>

                                                <p>
                                                    Important alerts about
                                                    your Aviora system.
                                                </p>

                                            </div>

                                        </div>


                                        <button
                                            type="button"
                                            className={`avi-set-toggle ${notifications.system ? "active" : ""
                                                }`}
                                            onClick={() =>
                                                setNotifications({
                                                    ...notifications,
                                                    system:
                                                        !notifications.system
                                                })
                                            }
                                        >
                                            <span></span>
                                        </button>

                                    </div>

                                </div>


                                <div className="avi-set-action-row">

                                    <button
                                        type="button"
                                        className="avi-set-primary-btn"
                                        onClick={saveNotifications}
                                    >
                                        <FiSave />
                                        Save Preferences
                                    </button>

                                </div>

                            </div>

                        )}


                        {/* =================================================
                            BUSINESS
                        ================================================= */}

                        {activeSection === "business" && (

                            <div className="avi-set-section">

                                <div className="avi-set-section-heading">

                                    <div>

                                        <span className="avi-set-kicker">
                                            BUSINESS
                                        </span>

                                        <h2>
                                            Business Settings
                                        </h2>

                                        <p>
                                            Manage your Aviora company
                                            information.
                                        </p>

                                    </div>

                                    <div className="avi-set-heading-icon">
                                        <FiBriefcase />
                                    </div>

                                </div>


                                <div className="avi-set-form-grid">

                                    <div className="avi-set-field">

                                        <label>
                                            Company Name
                                        </label>

                                        <div className="avi-set-input-wrap">

                                            <FiBriefcase />

                                            <input
                                                type="text"
                                                name="companyName"
                                                value={business.companyName}
                                                onChange={
                                                    handleBusinessChange
                                                }
                                            />

                                        </div>

                                    </div>


                                    <div className="avi-set-field">

                                        <label>
                                            Support Email
                                        </label>

                                        <div className="avi-set-input-wrap">

                                            <FiMail />

                                            <input
                                                type="email"
                                                name="email"
                                                value={business.email}
                                                onChange={
                                                    handleBusinessChange
                                                }
                                            />

                                        </div>

                                    </div>


                                    <div className="avi-set-field">

                                        <label>
                                            Support Phone
                                        </label>

                                        <div className="avi-set-input-wrap">

                                            <FiPhone />

                                            <input
                                                type="tel"
                                                name="phone"
                                                value={business.phone}
                                                onChange={
                                                    handleBusinessChange
                                                }
                                                placeholder="Enter support number"
                                            />

                                        </div>

                                    </div>


                                    <div className="avi-set-field">

                                        <label>
                                            Currency
                                        </label>

                                        <div className="avi-set-input-wrap">

                                            <FiGlobe />

                                            <select
                                                name="currency"
                                                value={business.currency}
                                                onChange={
                                                    handleBusinessChange
                                                }
                                            >

                                                <option>
                                                    INR (₹)
                                                </option>

                                                <option>
                                                    USD ($)
                                                </option>

                                                <option>
                                                    EUR (€)
                                                </option>

                                                <option>
                                                    GBP (£)
                                                </option>

                                            </select>

                                        </div>

                                    </div>


                                    <div className="avi-set-field">

                                        <label>
                                            Timezone
                                        </label>

                                        <div className="avi-set-input-wrap">

                                            <FiGlobe />

                                            <select
                                                name="timezone"
                                                value={business.timezone}
                                                onChange={
                                                    handleBusinessChange
                                                }
                                            >

                                                <option>
                                                    Asia/Kolkata
                                                </option>

                                                <option>
                                                    Asia/Dubai
                                                </option>

                                                <option>
                                                    Europe/London
                                                </option>

                                                <option>
                                                    America/New_York
                                                </option>

                                            </select>

                                        </div>

                                    </div>

                                </div>


                                <div className="avi-set-action-row">

                                    <button
                                        type="button"
                                        className="avi-set-primary-btn"
                                        onClick={saveBusiness}
                                    >
                                        <FiSave />
                                        Save Business Settings
                                    </button>

                                </div>

                            </div>

                        )}


                        {/* =================================================
                            PREFERENCES
                        ================================================= */}

                        {activeSection === "preferences" && (

                            <div className="avi-set-section">

                                <div className="avi-set-section-heading">

                                    <div>

                                        <span className="avi-set-kicker">
                                            PREFERENCES
                                        </span>

                                        <h2>
                                            System Preferences
                                        </h2>

                                        <p>
                                            General preferences for
                                            your administration panel.
                                        </p>

                                    </div>

                                    <div className="avi-set-heading-icon">
                                        <FiSliders />
                                    </div>

                                </div>


                                <div className="avi-set-preference-card">

                                    <div className="avi-set-preference-row">

                                        <div>

                                            <h3>
                                                Language
                                            </h3>

                                            <p>
                                                Language used throughout
                                                the admin panel.
                                            </p>

                                        </div>

                                        <select>
                                            <option>
                                                English
                                            </option>
                                        </select>

                                    </div>


                                    <div className="avi-set-preference-row">

                                        <div>

                                            <h3>
                                                Date Format
                                            </h3>

                                            <p>
                                                Format used when displaying
                                                dates in reports and bookings.
                                            </p>

                                        </div>

                                        <select>

                                            <option>
                                                DD/MM/YYYY
                                            </option>

                                            <option>
                                                MM/DD/YYYY
                                            </option>

                                        </select>

                                    </div>


                                    <div className="avi-set-preference-row">

                                        <div>

                                            <h3>
                                                Default Dashboard View
                                            </h3>

                                            <p>
                                                Choose the default page
                                                shown after login.
                                            </p>

                                        </div>

                                        <select>

                                            <option>
                                                Dashboard
                                            </option>

                                            <option>
                                                Bookings
                                            </option>

                                            <option>
                                                Reports
                                            </option>

                                        </select>

                                    </div>

                                </div>


                                {/* DANGER ZONE */}

                                <div className="avi-set-danger-zone">

                                    <div className="avi-set-danger-heading">

                                        <FiAlertTriangle />

                                        <div>

                                            <h3>
                                                Reset Local Preferences
                                            </h3>

                                            <p>
                                                This resets preferences
                                                saved on this browser.
                                            </p>

                                        </div>

                                    </div>


                                    <button
                                        type="button"
                                        className="avi-set-danger-btn"
                                        onClick={resetPreferences}
                                    >
                                        Reset Preferences
                                    </button>

                                </div>

                            </div>

                        )}

                    </section>

                </div>

            </main>

        </div>
    );
}

export default Settings;