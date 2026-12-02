import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    FiUsers,
    FiMapPin,
    FiPackage,
    FiCalendar,
    FiDollarSign,
    FiBell,
    FiSearch,
    FiArrowUpRight,
    FiMoreVertical,
    FiClock,
    FiCheckCircle,
    FiXCircle,
    FiUserCheck,
    FiNavigation,
    FiAlertCircle
} from "react-icons/fi";

import AdminSidebar from "./AdminSidebar";

import "./AdminDashboard.css";

function AdminDashboard() {
    const [users, setUsers] = useState([]);
    const [loadingUsers, setLoadingUsers] = useState(true);
    const [activeUsers, setActiveUsers] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    const [dashboardStats, setDashboardStats] = useState({
        totalUsers: 0,
        totalDestinations: 0,
        totalPackages: 0,
        totalBookings: 0,
        confirmedBookings: 0,
        pendingBookings: 0,
        cancelledBookings: 0,
        totalRevenue: 0
    });

    const [loadingStats, setLoadingStats] = useState(true);
    //fetch active users
    const fetchActiveUsers = async () => {

        try {

            const response = await fetch(
                "http://localhost:5000/active-users"
            );

            const data = await response.json();

            if (data.success) {
                setActiveUsers(data.users);
            }

        } catch (error) {

            console.error(
                "Error fetching active users:",
                error
            );

        }
    };


    //fetch user  
    const fetchUsers = async () => {
        try {

            setLoadingUsers(true);

            const response = await fetch("http://localhost:5000/users");

            if (!response.ok) {
                throw new Error("Failed to fetch users");
            }

            const data = await response.json();

            console.log("Users API response:", data);

            if (data.success) {
                setUsers(data.users);
            } else {
                setUsers([]);
                console.error(data.message);
            }

        } catch (error) {

            console.error("Error fetching users:", error);
            setUsers([]);

        } finally {

            setLoadingUsers(false);

        }
    };

    // =====================================================
    // FETCH DASHBOARD STATISTICS
    // =====================================================

    const fetchDashboardStats = async () => {

        try {

            setLoadingStats(true);

            const response = await fetch(
                "http://localhost:5000/api/admin/dashboard-stats"
            );

            if (!response.ok) {
                throw new Error("Failed to fetch dashboard statistics");
            }

            const data = await response.json();

            console.log(
                "Dashboard statistics API response:",
                data
            );

            if (data.success) {

                setDashboardStats(data.stats);

            } else {

                console.error(data.message);

            }

        } catch (error) {

            console.error(
                "Error fetching dashboard statistics:",
                error
            );

        } finally {

            setLoadingStats(false);

        }
    };
    useEffect(() => {

        fetchUsers();
        fetchActiveUsers();
        fetchDashboardStats();

        // Refresh dashboard data every 5 seconds
        const interval = setInterval(() => {

            fetchUsers();
            fetchActiveUsers();
            fetchDashboardStats();

        }, 5000);

        return () => clearInterval(interval);

    }, []);


    const filteredUsers = users.filter((user, index) => {

        const search = searchTerm.toLowerCase().trim();

        if (!search) {
            return true;
        }

        const id = String(index + 1).toLowerCase();

        const name = `${user.fname || ""} ${user.lname || ""}`
            .toLowerCase();

        const email = String(user.email || "").toLowerCase();

        const mobile = String(user.mobile || "").toLowerCase();

        const country = String(user.country || "").toLowerCase();

        const dob = user.dob
            ? new Date(user.dob)
                .toLocaleDateString("en-GB")
                .toLowerCase()
            : "";

        const status = user.is_active
            ? "online"
            : "offline";

        return (
            id.includes(search) ||
            name.includes(search) ||
            email.includes(search) ||
            mobile.includes(search) ||
            country.includes(search) ||
            dob.includes(search) ||
            status.includes(search)
        );
    });
return (

    <div className="avi-admin-page">

        {/* =====================================================
            EXTERNAL SIDEBAR
        ===================================================== */}

        <AdminSidebar />

        {/* =====================================================
            MAIN AREA
        ===================================================== */}

        <main className="avi-dashboard-area">

            {/* =================================================
                HEADER
            ================================================= */}

            <header className="avi-dashboard-header">

                <div className="avi-header-content">

                    <p className="avi-breadcrumb">
                        AVIORA <span>/</span> Dashboard
                    </p>

                    <h1>
                        Welcome back, Admin
                    </h1>

                    <p className="avi-header-description">
                        Manage your travel business, bookings,
                        customers and destinations from one place.
                    </p>

                </div>

                <div className="avi-header-actions">

                    {/* NOTIFICATION */}

                    <button className="avi-notification">

                        <FiBell />

                        <span></span>

                    </button>


                    {/* PROFILE */}

                    <div className="avi-header-admin">

                        <div className="avi-header-avatar">
                            A
                        </div>

                        <div className="avi-header-admin-info">

                            <strong>
                                Admin
                            </strong>

                            <small>
                                Administrator
                            </small>

                        </div>

                    </div>

                </div>

            </header>


            {/* =================================================
                STATISTICS
            ================================================= */}

            <section className="avi-statistics">

                {/* USERS */}

                <div className="avi-stat-box">

                    <div className="avi-stat-top">

                        <div className="avi-stat-icon">
                            <FiUsers />
                        </div>

                        <span className="avi-stat-label">
                            USERS
                        </span>

                    </div>

                    <div className="avi-stat-number">

                        {loadingUsers
                            ? "..."
                            : users.length.toLocaleString()
                        }

                    </div>

                    <div className="avi-stat-bottom">

                        <span className="avi-growth">
                            <FiArrowUpRight />
                            12.5%
                        </span>

                        <span>
                            Total registered users
                        </span>

                    </div>

                </div>


                {/* DESTINATIONS */}

                <div className="avi-stat-box">

                    <div className="avi-stat-top">

                        <div className="avi-stat-icon">
                            <FiMapPin />
                        </div>

                        <span className="avi-stat-label">
                            DESTINATIONS
                        </span>

                    </div>

                    <div className="avi-stat-number">

                        {loadingStats
                            ? "..."
                            : dashboardStats.totalDestinations.toLocaleString()
                        }

                    </div>

                    <div className="avi-stat-bottom">

                        <span className="avi-active-label">
                            Active
                        </span>

                        <span>
                            Available destinations
                        </span>

                    </div>

                </div>


                {/* PACKAGES */}

                <div className="avi-stat-box">

                    <div className="avi-stat-top">

                        <div className="avi-stat-icon">
                            <FiPackage />
                        </div>

                        <span className="avi-stat-label">
                            PACKAGES
                        </span>

                    </div>

                    <div className="avi-stat-number">

                        {loadingStats
                            ? "..."
                            : dashboardStats.totalPackages.toLocaleString()
                        }

                    </div>

                    <div className="avi-stat-bottom">

                        <span className="avi-growth">
                            <FiArrowUpRight />
                            8.4%
                        </span>

                        <span>
                            Travel packages
                        </span>

                    </div>

                </div>


                {/* BOOKINGS */}

                <div className="avi-stat-box">

                    <div className="avi-stat-top">

                        <div className="avi-stat-icon">
                            <FiCalendar />
                        </div>

                        <span className="avi-stat-label">
                            BOOKINGS
                        </span>

                    </div>

                    <div className="avi-stat-number">

                        {loadingStats
                            ? "..."
                            : dashboardStats.totalBookings.toLocaleString()
                        }

                    </div>

                    <div className="avi-stat-bottom">

                        <span className="avi-growth">
                            <FiArrowUpRight />
                            15.8%
                        </span>

                        <span>
                            Total bookings
                        </span>

                    </div>

                </div>

            </section>


            {/* =================================================
                QUICK BOOKING STATUS
            ================================================= */}

            <section className="avi-summary-row">

                {/* CONFIRMED */}

                <div className="avi-summary-card">

                    <div className="avi-summary-icon">
                        <FiCheckCircle />
                    </div>

                    <div>

                        <span>
                            Confirmed Bookings
                        </span>

                        <strong>
                            {loadingStats
                                ? "..."
                                : dashboardStats.confirmedBookings.toLocaleString()
                            }
                        </strong>

                    </div>

                </div>


                {/* PENDING */}

                <div className="avi-summary-card">

                    <div className="avi-summary-icon avi-warning-icon">
                        <FiClock />
                    </div>

                    <div>

                        <span>
                            Pending Approval
                        </span>

                        <strong>
                            {loadingStats
                                ? "..."
                                : dashboardStats.pendingBookings.toLocaleString()
                            }
                        </strong>

                    </div>

                </div>


                {/* CANCELLED */}

                <div className="avi-summary-card">

                    <div className="avi-summary-icon avi-danger-icon">
                        <FiXCircle />
                    </div>

                    <div>

                        <span>
                            Cancelled Bookings
                        </span>

                        <strong>
                            {loadingStats
                                ? "..."
                                : dashboardStats.cancelledBookings.toLocaleString()
                            }
                        </strong>

                    </div>

                </div>


                {/* REVENUE */}

                <div className="avi-summary-card">

                    <div className="avi-summary-icon">
                        <FiDollarSign />
                    </div>

                    <div>

                        <span>
                            Total Revenue
                        </span>

                        <strong>
                            {loadingStats
                                ? "..."
                                : `₹${dashboardStats.totalRevenue.toLocaleString("en-IN")}`
                            }
                        </strong>

                    </div>

                </div>

            </section>

            {/* =================================================
                LOWER INFORMATION
            ================================================= */}

            <section className="avi-lower-grid">


                {/* =================================================
                    POPULAR DESTINATIONS
                ================================================= */}

                <div className="avi-information-card">

                    <div className="avi-card-heading">

                        <div>

                            <h3>
                                Popular Destinations
                            </h3>

                            <p>
                                Most booked travel destinations
                            </p>

                        </div>

                        <button className="avi-more">
                            <FiMoreVertical />
                        </button>

                    </div>

                    <div className="avi-destination-list">


                        <div className="avi-destination">

                            <div className="avi-destination-image avi-dubai">
                                Dubai
                            </div>

                            <div className="avi-destination-details">

                                <strong>
                                    Dubai
                                </strong>

                                <span>
                                    10 bookings
                                </span>

                            </div>

                            <b>
                                17%
                            </b>

                        </div>

                        <div className="avi-destination">

                            <div className="avi-destination-image avi-bali">
                                Bali
                            </div>

                            <div className="avi-destination-details">

                                <strong>
                                    Bali
                                </strong>

                                <span>
                                    10 bookings
                                </span>

                            </div>

                            <b>
                                20%
                            </b>

                        </div>

                        <div className="avi-destination">

                            <div className="avi-destination-image avi-swiss">
                                Swiss
                            </div>

                            <div className="avi-destination-details">

                                <strong>
                                    Switzerland
                                </strong>

                                <span>
                                    22 bookings
                                </span>

                            </div>

                            <b>
                                18%
                            </b>

                        </div>

                        <div className="avi-destination">

                            <div className="avi-destination-image avi-goa">
                                Goa
                            </div>

                            <div className="avi-destination-details">

                                <strong>
                                    Goa
                                </strong>

                                <span>
                                    19 bookings
                                </span>

                            </div>

                            <b>
                                16%
                            </b>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    TRAVEL BUSINESS OVERVIEW
                ================================================= */}

                <div className="avi-information-card">

                    <div className="avi-card-heading">

                        <div>

                            <h3>
                                Travel Business Overview
                            </h3>

                            <p>
                                Important information
                            </p>

                        </div>

                    </div>

                    <div className="avi-overview-list">

                        {/* ACTIVE USERS */}

                        <div className="avi-overview-item">

                            <div className="avi-overview-icon">
                                <FiUserCheck />
                            </div>

                            <div>

                                <strong>
                                    Active Users
                                </strong>

                                <span>
                                    Currently logged-in customers
                                </span>

                            </div>

                            <b>

                                {loadingUsers
                                    ? "..."
                                    : activeUsers.length
                                }

                            </b>

                        </div>

                        {/* ACTIVE DESTINATIONS */}

                        <div className="avi-overview-item">

                            <div className="avi-overview-icon">
                                <FiNavigation />
                            </div>

                            <div>

                                <strong>
                                    Active Destinations
                                </strong>

                                <span>

                                    {loadingStats
                                        ? "Loading destinations..."
                                        : `${dashboardStats.totalDestinations.toLocaleString()} destinations available`
                                    }

                                </span>

                            </div>

                            <b>

                                {loadingStats
                                    ? "..."
                                    : dashboardStats.totalDestinations.toLocaleString()
                                }

                            </b>

                        </div>


                        {/* AVAILABLE PACKAGES */}

                        <div className="avi-overview-item">

                            <div className="avi-overview-icon">
                                <FiPackage />
                            </div>

                            <div>

                                <strong>
                                    Available Packages
                                </strong>

                                <span>

                                    {loadingStats
                                        ? "Loading packages..."
                                        : `${dashboardStats.totalPackages.toLocaleString()} travel packages`
                                    }

                                </span>

                            </div>

                            <b>

                                {loadingStats
                                    ? "..."
                                    : dashboardStats.totalPackages.toLocaleString()
                                }

                            </b>

                        </div>


                        {/* PENDING ACTIONS */}

                        <div className="avi-overview-item">

                            <div className="avi-overview-icon">
                                <FiAlertCircle />
                            </div>

                            <div>

                                <strong>
                                    Pending Actions
                                </strong>

                                <span>

                                    {loadingStats
                                        ? "Loading pending bookings..."
                                        : `${dashboardStats.pendingBookings.toLocaleString()} bookings need approval`
                                    }

                                </span>

                            </div>

                            <b>

                                {loadingStats
                                    ? "..."
                                    : dashboardStats.pendingBookings.toLocaleString()
                                }

                            </b>

                        </div>

                    </div>

                </div>

            </section>


            {/* =================================================
                FOOTER
            ================================================= */}

            <footer className="avi-dashboard-footer">

                <span>
                    © 2026 AVIORA Travels
                </span>

                <span>
                    Admin Dashboard • Secure Management System
                </span>

            </footer>


        </main>

    </div>

);
}
export default AdminDashboard;