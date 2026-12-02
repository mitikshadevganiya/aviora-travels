import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AdminLogin.css";

import {
    FaPlane,
    FaUser,
    FaLock,
    FaEye,
    FaEyeSlash,
    FaArrowRight,
    FaShieldAlt
} from "react-icons/fa";

export default function AdminLogin() {

    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);


    // ================= LOGIN AUTHENTICATION =================

    const handleLogin = (e) => {

        e.preventDefault();

        // Admin username and password
        const adminUsername = "aviora_admin";
        const adminPassword = "aviora@182526";


        // Check username and password
        if (
            username === adminUsername &&
            password === adminPassword
        ) {

            // Save login status
            localStorage.setItem("adminLoggedIn", "true");

            alert("Admin Login Successful!");

            // Go to dashboard
            navigate("/admin-dashboard");

        } else {

            alert("Invalid username or password!");

        }
    };


    return (

        <div className="admin-page">

            {/* Background overlay */}
            <div className="admin-bg"></div>


            {/* ================= HEADER ================= */}

            <header className="admin-header">

                <a href="/" className="admin-logo">

                    <div className="admin-logo-icon">
                        <FaPlane />
                    </div>

                    <div>
                        <h2>AVIORA</h2>
                        <span>Travels</span>
                    </div>

                </a>


                <div className="admin-portal">

                    <FaShieldAlt />

                    <span>ADMIN PORTAL</span>

                </div>

            </header>


            {/* ================= MAIN CONTENT ================= */}

            <main className="admin-main">


                {/* ================= LEFT TEXT ================= */}

                <div className="admin-intro">

                    <span className="intro-label">
                        ✦ TRAVEL MANAGEMENT
                    </span>


                    <h1>

                        Manage every
                        <br />

                        <span>journey.</span>

                    </h1>


                    <p>
                        Your complete control center for bookings,
                        destinations, packages and customer experiences.
                    </p>


                    <div className="intro-line"></div>


                    <div className="intro-stats">

                        <div>

                            <strong>24/7</strong>

                            <span>
                                Management
                            </span>

                        </div>


                        <div>

                            <strong>100%</strong>

                            <span>
                                Secure Access
                            </span>

                        </div>

                    </div>

                </div>


                {/* ================= LOGIN CARD ================= */}

                <div className="admin-card">


                    <div className="card-top">

                        <div className="card-icon">
                            <FaShieldAlt />
                        </div>

                        <span>
                            ADMIN ACCESS
                        </span>

                    </div>


                    <div className="card-heading">

                        <h2>
                            Welcome back
                        </h2>

                        <p>
                            Sign in to your dashboard
                        </p>

                    </div>


                    {/* ================= LOGIN FORM ================= */}

                    <form onSubmit={handleLogin}>


                        {/* USERNAME */}

                        <div className="input-group">

                            <label>
                                Username
                            </label>


                            <div className="input-field">

                                <FaUser />


                                <input
                                    type="text"
                                    placeholder="Enter username"
                                    value={username}
                                    onChange={(e) =>
                                        setUsername(e.target.value)
                                    }
                                    required
                                />

                            </div>

                        </div>


                        {/* PASSWORD */}

                        <div className="input-group">

                            <label>
                                Password
                            </label>


                            <div className="input-field">

                                <FaLock />


                                <input
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    placeholder="Enter password"
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    required
                                />


                                <button
                                    type="button"
                                    className="eye-btn"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                >

                                    {showPassword
                                        ? <FaEyeSlash />
                                        : <FaEye />
                                    }

                                </button>

                            </div>

                        </div>


                        {/* REMEMBER */}

                        <div className="login-options">

                            <label>

                                <input
                                    type="checkbox"
                                />

                                Remember me

                            </label>


                            <a href="#">
                                Forgot password?
                            </a>

                        </div>


                        {/* LOGIN BUTTON */}

                        <button
                            type="submit"
                            className="dashboard-btn"
                        >

                            <span>
                                Enter Dashboard
                            </span>


                            <div>
                                <FaArrowRight />
                            </div>

                        </button>

                    </form>


                    {/* CARD FOOTER */}

                    <div className="card-footer">

                        <span>

                            <FaShieldAlt />

                            Secure administrator access

                        </span>


                        <a href="/">
                            Back to website
                        </a>

                    </div>

                </div>

            </main>


            {/* ================= FOOTER ================= */}

            <footer className="admin-footer">

                <span>
                    © 2026 AVIORA Travels
                </span>


                <span>
                    Secure Administration Portal
                </span>

            </footer>

        </div>
    );
}