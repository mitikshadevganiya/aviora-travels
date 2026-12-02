import React, { useState } from "react";
import { Link } from "react-router-dom";
import logo from "./logo.jpeg";

import { FiSun, FiMoon } from "react-icons/fi";
import { FaHeart } from "react-icons/fa";
import { HiOutlineUser } from "react-icons/hi2";

import {
    FiHome,
    FiMap,
    FiBriefcase,
    FiCalendar,
    FiUserPlus,
    FiPhone,
    FiUser,
    FiSettings,
    FiLogOut,
    FiX
} from "react-icons/fi";

import "./Header.css";

export default function Header({ darkMode, setDarkMode }) {

    // Sidebar state belongs to Header now
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <>
            {/* ================= SIDEBAR ================= */}

            <aside className={`admin-sidebar ${sidebarOpen ? "open" : ""}`}>

                {/* Sidebar Header */}
                <div className="sidebar-header">

                    <h2>TRAVEL WITH US!!</h2>

                    <button
                        className="sidebar-close"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <FiX />
                    </button>

                </div>


                {/* Profile */}
                <div className="admin-profile">

                    <div className="admin-avatar">
                        <FiUser />
                    </div>

                    <h3>AVIORA Travels</h3>

                </div>


                {/* Navigation */}
                <nav className="sidebar-menu">

                    {/* Home */}
                    <Link
                        to="/"
                        className="sidebar-item"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <span className="sidebar-icon">
                            <FiHome />
                        </span>

                        <span>Home</span>
                    </Link>


                    {/* Explore Destinations */}
                    <Link
                        to="/explore"
                        className="sidebar-item"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <span className="sidebar-icon">
                            <FiMap />
                        </span>

                        <span>Explore Destinations</span>
                    </Link>


                    {/* Packages */}
                    <Link
                        to="/packages"
                        className="sidebar-item"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <span className="sidebar-icon">
                            <FiBriefcase />
                        </span>

                        <span>Packages</span>
                    </Link>


                    {/* Book Now */}
                    <Link
                        to="/book-now"
                        className="sidebar-item"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <span className="sidebar-icon">
                            <FiCalendar />
                        </span>

                        <span>Book Now</span>
                    </Link>


                    {/* Register */}
                    <Link
                        to="/register"
                        className="sidebar-item"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <span className="sidebar-icon">
                            <FiUserPlus />
                        </span>

                        <span>Register</span>
                    </Link>


                    {/* Contact */}
                    <Link
                        to="/contact"
                        className="sidebar-item"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <span className="sidebar-icon">
                            <FiPhone />
                        </span>

                        <span>Contact Us</span>
                    </Link>


                    {/* Profile */}
                    <Link
                        to="/profile"
                        className="sidebar-item"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <span className="sidebar-icon">
                            <FiUser />
                        </span>

                        <span>Profile</span>
                    </Link>


                    {/* Divider */}
                    <div className="sidebar-divider"></div>


                    {/* Admin */}
                    <Link
                        to="/admin-login"
                        className="sidebar-item admin-item"
                        onClick={() => setSidebarOpen(false)}
                    >
                        <span className="sidebar-icon">
                            <FiSettings />
                        </span>

                        <span>Admin</span>
                    </Link>


                    {/* Logout */}
                    <button
                        className="sidebar-item logout-item"
                        onClick={() => {

                            localStorage.removeItem("user");

                            setSidebarOpen(false);

                            window.location.href = "/";

                        }}
                    >
                        <span className="sidebar-icon">
                            <FiLogOut />
                        </span>

                        <span>Logout</span>

                    </button>

                </nav>

            </aside>


            {/* Sidebar Overlay */}
            {sidebarOpen && (
                <div
                    className="sidebar-overlay"
                    onClick={() => setSidebarOpen(false)}
                ></div>
            )}


            {/* ================= HEADER ================= */}

            <header>

                <nav className="nav-bar">

                    {/* Logo / Sidebar Button */}
                    <Link
                        to="#"
                        className="logo"
                        onClick={(e) => {
                            e.preventDefault();
                            setSidebarOpen(true);
                        }}
                    >

                        <img
                            src={logo}
                            alt="logo"
                        />

                        <h2>
                            AVIORA<span>Travels</span>
                        </h2>

                    </Link>


                    {/* Main Navigation */}
                    <ul>

                        <li>
                            <Link to="/">Home</Link>
                        </li>

                        <li>
                            <Link to="/register">Register</Link>
                        </li>

                        <li>
                            <Link to="/explore">Explore Destination</Link>
                        </li>

                        <li>
                            <Link to="/packages">Pacakges</Link>
                        </li>

                        <li>
                            <Link to="/book-now">Book Now</Link>
                        </li>

                        <li>
                            <Link to="/contact">Contact</Link>
                        </li>

                        <li>
                            <Link to="/profile">Profile</Link>
                        </li>

                    </ul>


                    {/* Right Side Buttons */}
                    <div className="buttons">

                        {/* Wishlist */}
                        <button
                            className="wishlist-btn"
                            title="Wishlist"
                        >
                            <FaHeart />
                        </button>


                        {/* Dark / Light Mode */}
                        <button
                            className="theme-btn"
                            onClick={() => setDarkMode(!darkMode)}
                        >
                            {darkMode ? <FiSun /> : <FiMoon />}
                        </button>


                        {/* Login */}
                        <Link
                            to="/login"
                            className="login"
                        >
                            <HiOutlineUser className="login-icon" />
                            Login
                        </Link>

                    </div>

                </nav>

            </header>

        </>
    );
}