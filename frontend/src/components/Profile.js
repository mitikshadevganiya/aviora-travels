
import React, { useCallback, useEffect, useMemo, useState } from "react";
import logo from "./logo.jpeg";
import { Link, useNavigate } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import Footer from "../components/Footer";
import {
    FiUser,
    FiMail,
    FiPhone,
    FiMapPin,
    FiCalendar,
    FiHeart,
    FiClock,
    FiPackage,
    FiGlobe,
    FiEdit3,
    FiLogOut,
    FiMoon,
    FiSun,
    FiMenu,
    FiX,
    FiArrowRight,
    FiCheckCircle,
    FiCompass,
    FiStar,
    FiRefreshCw
} from "react-icons/fi";

import "./Profile.css";
const API_URL = "http://localhost:5000";

function Profile() {

    const navigate = useNavigate();

    // =====================================================
    // STATES
    // =====================================================
  const [sidebarOpen, setSidebarOpen] = useState(false);
    const [user, setUser] = useState(null);

    const [wishlist, setWishlist] = useState([]);
    const [history, setHistory] = useState([]);

    const [loading, setLoading] = useState(true);
    const [wishlistLoading, setWishlistLoading] = useState(true);
    const [historyLoading, setHistoryLoading] = useState(true);

    const [refreshing, setRefreshing] = useState(false);

    const [error, setError] = useState("");

    const [darkMode, setDarkMode] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    const [activeTab, setActiveTab] = useState("overview");


    // =====================================================
    // GET LOGGED IN USER
    // =====================================================

    const getLoggedInUser = () => {

        try {

            const storedUser = localStorage.getItem("user");

            if (!storedUser) {
                return null;
            }

            return JSON.parse(storedUser);

        } catch (error) {

            console.error(
                "LOCAL STORAGE USER ERROR:",
                error
            );

            return null;
        }

    };


    // =====================================================
    // GET USER ID
    // SUPPORTS id AND user_id
    // =====================================================

    const getUserId = () => {

        const loggedUser = getLoggedInUser();

        if (!loggedUser) {
            return null;
        }

        const userId =
            loggedUser.id ||
            loggedUser.user_id;

        if (!userId) {
            return null;
        }

        return Number(userId);

    };


    // =====================================================
    // LOAD PROFILE
    // GET /api/profile/:id
    // =====================================================

    const loadProfile = useCallback(async (userId) => {

        try {

            setLoading(true);
            setError("");

            const response = await fetch(
                `${API_URL}/api/profile/${userId}`
            );

            const result = await response.json().catch(
                () => ({})
            );

            if (!response.ok) {

                throw new Error(
                    result.message ||
                    "Unable to load profile."
                );

            }

            console.log(
                "PROFILE API RESULT:",
                result
            );


            if (!result.success) {

                throw new Error(
                    result.message ||
                    "User profile not found."
                );

            }


            const profileData =
                result.user ||
                result.data ||
                null;


            if (!profileData) {

                throw new Error(
                    "User profile not found."
                );

            }


            setUser(profileData);


            // =====================================================
            // UPDATE LOCAL STORAGE WITH LATEST DATABASE DATA
            // =====================================================

            try {

                const oldUser =
                    JSON.parse(
                        localStorage.getItem("user") || "{}"
                    );


                const updatedUser = {

                    ...oldUser,
                    ...profileData,

                    id:
                        profileData.id ||
                        oldUser.id ||
                        oldUser.user_id ||

                        userId,

                    user_id:
                        profileData.user_id ||
                        oldUser.user_id ||
                        profileData.id ||
                        oldUser.id ||
                        userId

                };


                localStorage.setItem(
                    "user",
                    JSON.stringify(updatedUser)
                );

            } catch (storageError) {

                console.error(
                    "LOCAL STORAGE UPDATE ERROR:",
                    storageError
                );

            }


        } catch (error) {

            console.error(
                "PROFILE LOAD ERROR:",
                error
            );

            setError(
                error.message ||
                "Unable to load profile."
            );

        } finally {

            setLoading(false);

        }

    }, []);


    // =====================================================
    // LOAD WISHLIST
    // GET /api/wishlist/:userId
    // =====================================================

    const loadWishlist = useCallback(async (userId) => {

        try {

            setWishlistLoading(true);

            const response = await fetch(
                `${API_URL}/api/wishlist/${userId}`
            );


            const result =
                await response.json().catch(
                    () => ({})
                );


            if (!response.ok) {

                throw new Error(
                    result.message ||
                    "Unable to load wishlist."
                );

            }


            console.log(
                "WISHLIST API RESULT:",
                result
            );


            if (result.success) {

                const wishlistData =
                    result.wishlist ||
                    result.data ||
                    [];

                setWishlist(
                    Array.isArray(wishlistData)
                        ? wishlistData
                        : []
                );

            } else {

                setWishlist([]);

            }


        } catch (error) {

            console.error(
                "WISHLIST ERROR:",
                error
            );

            setWishlist([]);

        } finally {

            setWishlistLoading(false);

        }

    }, []);


    // =====================================================
    // LOAD BOOKING HISTORY
    // GET /api/bookings/user/:userId
    // =====================================================

    const loadHistory = useCallback(async (userId) => {

        try {

            setHistoryLoading(true);

            const response = await fetch(
                `${API_URL}/api/bookings/user/${userId}`
            );


            const result =
                await response.json().catch(
                    () => ({})
                );


            if (!response.ok) {

                throw new Error(
                    result.message ||
                    "Unable to load booking history."
                );

            }


            console.log(
                "BOOKING HISTORY API RESULT:",
                result
            );


            if (result.success) {

                const bookingData =
                    result.bookings ||
                    result.data ||
                    [];

                setHistory(
                    Array.isArray(bookingData)
                        ? bookingData
                        : []
                );

            } else {

                setHistory([]);

            }


        } catch (error) {

            console.error(
                "BOOKING HISTORY ERROR:",
                error
            );

            setHistory([]);

        } finally {

            setHistoryLoading(false);

        }

    }, []);


    // =====================================================
    // LOAD ALL PROFILE DATA
    // =====================================================

    const loadAllData = useCallback(async (
        showRefresh = false
    ) => {

        const userId = getUserId();


        if (!userId) {

            setLoading(false);

            setError(
                "Please login to view your profile."
            );

            return;

        }


        if (showRefresh) {
            setRefreshing(true);
        }


        await Promise.all([

            loadProfile(userId),

            loadWishlist(userId),

            loadHistory(userId)

        ]);


        if (showRefresh) {
            setRefreshing(false);
        }

    }, [
        loadProfile,
        loadWishlist,
        loadHistory
    ]);


    // =====================================================
    // LOAD DATA WHEN PROFILE OPENS
    // AUTO REFRESH EVERY 10 SECONDS
    // =====================================================

    useEffect(() => {

        loadAllData();


        // Refresh database data every 10 seconds

        const refreshInterval =
            setInterval(() => {

                loadAllData();

            }, 10000);


        // Refresh when user returns to browser tab

        const handleFocus = () => {

            loadAllData();

        };


        window.addEventListener(
            "focus",
            handleFocus
        );


        return () => {

            clearInterval(
                refreshInterval
            );

            window.removeEventListener(
                "focus",
                handleFocus
            );

        };

    }, [loadAllData]);


    // =====================================================
    // REMOVE FROM WISHLIST
    // =====================================================

    const removeWishlist = async (packageId) => {

        const userId = getUserId();


        if (!userId) {

            alert(
                "Please login first."
            );

            return;

        }


        try {

            const response = await fetch(

                `${API_URL}/api/wishlist/toggle`,

                {

                    method: "POST",

                    headers: {

                        "Content-Type":
                            "application/json"

                    },

                    body: JSON.stringify({

                        user_id: Number(userId),

                        package_id: Number(packageId)

                    })

                }

            );


            const result =
                await response.json().catch(
                    () => ({})
                );


            if (!response.ok) {

                throw new Error(

                    result.message ||

                    "Unable to update wishlist."

                );

            }


            if (result.success) {

                // Update immediately

                setWishlist(prev =>

                    prev.filter(item =>

                        Number(
                            item.package_id
                        ) !== Number(packageId)

                    )

                );


                // Reload latest database data

                loadWishlist(userId);

            }


        } catch (error) {

            console.error(
                "REMOVE WISHLIST ERROR:",
                error
            );

            alert(

                error.message ||

                "Unable to remove wishlist."

            );

        }

    };


    // =====================================================
    // LOGOUT
    // =====================================================

    const handleLogout = () => {

        localStorage.removeItem("user");

        localStorage.removeItem("user_id");

        navigate("/login");

    };


    // =====================================================
    // GET FULL NAME
    // =====================================================

    const getFullName = () => {

        if (!user) {
            return "Traveler";
        }


        // Support full_name

        if (user.full_name) {
            return user.full_name;
        }


        const firstName =
            user.fname ||
            user.first_name ||
            "";


        const lastName =
            user.lname ||
            user.last_name ||
            "";


        const fullName =
            `${firstName} ${lastName}`.trim();


        return fullName || "Traveler";

    };


    // =====================================================
    // USERNAME
    // =====================================================

    const getUsername = () => {

        if (!user) {
            return "@traveler";
        }


        if (user.username) {

            return user.username.startsWith("@")
                ? user.username
                : `@${user.username}`;

        }


        if (user.email) {

            return `@${
                user.email.split("@")[0]
            }`;

        }


        return "@traveler";

    };


    // =====================================================
    // GET PHONE
    // SUPPORTS DIFFERENT DATABASE COLUMN NAMES
    // =====================================================

    const getPhone = () => {

        if (!user) {
            return "Not available";
        }


        return (

            user.Phoneno ||

            user.phone ||

            user.phone_number ||

            "Not available"

        );

    };


    // =====================================================
    // FORMAT DATE
    // =====================================================

    const formatDate = (date) => {

        if (!date) {
            return "Not available";
        }


        const d = new Date(date);


        if (Number.isNaN(d.getTime())) {
            return date;
        }


        return d.toLocaleDateString(

            "en-IN",

            {

                day: "2-digit",

                month: "short",

                year: "numeric"

            }

        );

    };


    // =====================================================
    // FORMAT MONEY
    // =====================================================

    const formatMoney = (amount) => {

        const value = Number(amount || 0);

        return value.toLocaleString(
            "en-IN"
        );

    };


    // =====================================================
    // STATISTICS
    // =====================================================

    const statistics = useMemo(() => {

        const totalTrips =
            history.length;


        const uniqueCountries =
            [

                ...new Set(

                    history
                        .map(item =>
                            item.country
                        )
                        .filter(Boolean)

                )

            ];


        const travelPoints =
            totalTrips * 100;


        let travelLevel =
            "New Explorer";


        if (totalTrips >= 10) {

            travelLevel =
                "World Traveler";

        } else if (totalTrips >= 5) {

            travelLevel =
                "Globe Trotter";

        } else if (totalTrips >= 3) {

            travelLevel =
                "Adventure Seeker";

        } else if (totalTrips >= 1) {

            travelLevel =
                "Explorer";

        }


        const progress =
            Math.min(
                totalTrips * 10,
                100
            );


        return {

            totalTrips,

            uniqueCountries,

            travelPoints,

            travelLevel,

            progress

        };

    }, [history]);


    // =====================================================
    // UPCOMING TRIPS
    // =====================================================

    const upcomingTrips = useMemo(() => {

        const today = new Date();

        today.setHours(
            0,
            0,
            0,
            0
        );


        return history.filter(item => {

            if (!item.travel_date) {
                return false;
            }


            const tripDate =
                new Date(item.travel_date);


            tripDate.setHours(
                0,
                0,
                0,
                0
            );


            const bookingStatus =
                String(
                    item.booking_status || ""
                ).toLowerCase();


            return (

                tripDate >= today &&

                bookingStatus !== "cancelled"

            );

        });

    }, [history]);


    // =====================================================
    // RECENT TRIPS
    // =====================================================

    const recentTrips = useMemo(() => {

        return [...history]
            .sort((a, b) => {

                const dateA =
                    new Date(
                        a.created_at ||
                        a.travel_date ||
                        0
                    );

                const dateB =
                    new Date(
                        b.created_at ||
                        b.travel_date ||
                        0
                    );

                return dateB - dateA;

            })
            .slice(0, 5);

    }, [history]);


    // =====================================================
    // FIRST LETTER
    // =====================================================

    const firstLetter =
        getFullName()
            .charAt(0)
            .toUpperCase();


    // =====================================================
    // LOADING
    // =====================================================

    if (loading && !user) {

        return (

            <div
                className={
                    darkMode
                        ? "profile-page dark-theme"
                        : "profile-page"
                }
            >

                <div className="profile-loading">

                    <div className="profile-spinner"></div>

                    <h2>
                        Loading your travel profile...
                    </h2>

                    <p>
                        Preparing your journey dashboard.
                    </p>

                </div>

            </div>

        );

    }


    // =====================================================
    // ERROR / LOGIN REQUIRED
    // =====================================================

    if (error && !user) {

        return (

            <div
                className={
                    darkMode
                        ? "profile-page dark-theme"
                        : "profile-page"
                }
            >

                <div className="profile-login-required">

                    <div className="login-required-icon">
                        <FiUser />
                    </div>

                    <h2>
                        Login Required
                    </h2>

                    <p>
                        {error}
                    </p>

                    <button
                        onClick={() =>
                            navigate("/login")
                        }
                    >

                        Login Now

                        <FiArrowRight />

                    </button>

                </div>

            </div>

        );

    }


    // =====================================================
    // MAIN PAGE
    // =====================================================

    return (

        <div
            className={
                darkMode
                    ? "profile-page dark-theme"
                    : "profile-page"
            }
        >


            {/* HEADER */}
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
                       <button className="profile-login-btn"
                            onClick={handleLogout}
                        >

                            <FiLogOut />

                            <span>
                                Logout
                            </span>

                        </button>

                    </div>

                </nav>

            </header>

            {/* BREADCRUMB */}

            <div className="profile-breadcrumb">

                <div className="profile-container">

                    <Link to="/">
                        Home
                    </Link>

                    <span>/</span>

                    <strong>
                        Profile
                    </strong>

                </div>

            </div>


            {/* HERO */}

           {/* =====================================================
    HERO
===================================================== */}

<section className="profile-hero">

    <div className="profile-container">

        <div className="profile-hero-content">

            {/* AVATAR */}
            <div className="profile-avatar">

                {user?.profile_image ? (

                    <img
                        src={user.profile_image}
                        alt={getFullName()}
                    />

                ) : (

                    <span>
                        {firstLetter}
                    </span>

                )}

            </div>


            {/* INTRODUCTION */}
            <div className="profile-introduction">

                <span className="profile-small-title">
                    YOUR TRAVEL PROFILE
                </span>

                <h1>
                    Welcome back, {getFullName()}
                </h1>

                <p className="profile-username">
                    {getUsername()}
                </p>

                <p className="profile-hero-text">
                    Keep exploring, discovering and creating
                    unforgettable travel memories.
                </p>

            </div>


            {/* EDIT PROFILE */}
            <Link
                to="/register"
                className="edit-profile-btn"
            >
                <FiEdit3 />
                <span>Edit Profile</span>
            </Link>

        </div>

    </div>

</section>

            {/* MAIN */}

            <main className="profile-main">

                <div className="profile-container">


                    {/* STATISTICS */}

                    <section className="profile-statistics">


                        <div className="stat-card">

                            <div className="stat-icon">
                                <FiPackage />
                            </div>

                            <div>

                                <strong>
                                    {statistics.totalTrips}
                                </strong>

                                <span>
                                    Trips
                                </span>

                            </div>

                        </div>


                        <div className="stat-card">

                            <div className="stat-icon">
                                <FiGlobe />
                            </div>

                            <div>

                                <strong>
                                    {statistics.uniqueCountries.length}
                                </strong>

                                <span>
                                    Countries
                                </span>

                            </div>

                        </div>


                        <div className="stat-card">

                            <div className="stat-icon">
                                <FiHeart />
                            </div>

                            <div>

                                <strong>
                                    {wishlist.length}
                                </strong>

                                <span>
                                    Wishlist
                                </span>

                            </div>

                        </div>


                        <div className="stat-card">

                            <div className="stat-icon">
                                <FiStar />
                            </div>

                            <div>

                                <strong>
                                    {statistics.travelPoints}
                                </strong>

                                <span>
                                    Points
                                </span>

                            </div>

                        </div>


                    </section>


                    {/* TABS */}

                    <div className="profile-tabs">


                        <button
                            className={
                                activeTab === "overview"
                                    ? "active"
                                    : ""
                            }
                            onClick={() =>
                                setActiveTab("overview")
                            }
                        >
                            Overview
                        </button>


                        <button
                            className={
                                activeTab === "wishlist"
                                    ? "active"
                                    : ""
                            }
                            onClick={() =>
                                setActiveTab("wishlist")
                            }
                        >

                            <FiHeart />

                            Wishlist

                        </button>


                        <button
                            className={
                                activeTab === "history"
                                    ? "active"
                                    : ""
                            }
                            onClick={() =>
                                setActiveTab("history")
                            }
                        >

                            <FiClock />

                            Travel History

                        </button>


                    </div>


                    {/* OVERVIEW */}

                    {activeTab === "overview" && (

                        <section className="profile-content-grid">


                            {/* PERSONAL DETAILS */}

                            <div className="profile-card personal-card">

                                <div className="card-heading">

                                    <div>

                                        <span>
                                            PROFILE
                                        </span>

                                        <h2>
                                            Personal Details
                                        </h2>

                                    </div>

                                    <FiUser />

                                </div>


                                <div className="personal-details">


                                    <div className="detail-item">

                                        <FiUser />

                                        <div>

                                            <span>
                                                Full Name
                                            </span>

                                            <strong>
                                                {getFullName()}
                                            </strong>

                                        </div>

                                    </div>


                                    <div className="detail-item">

                                        <FiMail />

                                        <div>

                                            <span>
                                                Email
                                            </span>

                                            <strong>
                                                {user?.email ||
                                                    "Not available"}
                                            </strong>

                                        </div>

                                    </div>


                                    <div className="detail-item">

                                        <FiPhone />

                                        <div>

                                            <span>
                                                Phone
                                            </span>

                                            <strong>
                                                {getPhone()}
                                            </strong>

                                        </div>

                                    </div>


                                    <div className="detail-item">

                                        <FiMapPin />

                                        <div>

                                            <span>
                                                Country
                                            </span>

                                            <strong>
                                                {user?.country ||
                                                    "Not available"}
                                            </strong>

                                        </div>

                                    </div>


                                    <div className="detail-item">

                                        <FiCalendar />

                                        <div>

                                            <span>
                                                Date of Birth
                                            </span>

                                            <strong>
                                                {formatDate(
                                                    user?.dob
                                                )}
                                            </strong>

                                        </div>

                                    </div>


                                </div>

                            </div>


                            {/* TRAVEL LEVEL */}

                            <div className="profile-card level-card">

                                <div className="card-heading">

                                    <div>

                                        <span>
                                            YOUR JOURNEY
                                        </span>

                                        <h2>
                                            Travel Level
                                        </h2>

                                    </div>

                                    <FiCompass />

                                </div>


                                <div className="level-content">

                                    <div className="level-circle">
                                        <FiCompass />
                                    </div>

                                    <h3>
                                        {statistics.travelLevel}
                                    </h3>

                                    <p>
                                        Keep traveling to unlock new levels.
                                    </p>


                                    <div className="progress-area">

                                        <div className="progress-label">

                                            <span>
                                                Travel Progress
                                            </span>

                                            <strong>
                                                {statistics.progress}%
                                            </strong>

                                        </div>


                                        <div className="progress-bar">

                                            <div
                                                style={{
                                                    width:
                                                        `${statistics.progress}%`
                                                }}
                                            ></div>

                                        </div>

                                    </div>

                                </div>

                            </div>


                            {/* UPCOMING TRIPS */}

                            <div className="profile-card upcoming-card">

                                <div className="card-heading">

                                    <div>

                                        <span>
                                            NEXT ADVENTURE
                                        </span>

                                        <h2>
                                            Upcoming Trips
                                        </h2>

                                    </div>

                                    <FiCalendar />

                                </div>


                                {historyLoading ? (

                                    <div className="small-loading">
                                        Loading trips...
                                    </div>

                                ) : upcomingTrips.length === 0 ? (

                                    <div className="empty-state">

                                        <FiCompass />

                                        <h3>
                                            No upcoming trips
                                        </h3>

                                        <p>
                                            Your next adventure is waiting.
                                        </p>

                                        <Link to="/packages">

                                            Explore Packages

                                            <FiArrowRight />

                                        </Link>

                                    </div>

                                ) : (

                                    <div className="upcoming-list">

                                        {upcomingTrips
                                            .slice(0, 3)
                                            .map((trip, index) => (

                                                <div
                                                    className="upcoming-item"
                                                    key={
                                                        trip.booking_id ||
                                                        trip.id ||
                                                        index
                                                    }
                                                >

                                                    <div className="trip-date">
                                                        <FiCalendar />
                                                    </div>

                                                    <div>

                                                        <h3>
                                                            {trip.package_name ||
                                                                "Travel Package"}
                                                        </h3>

                                                        <p>

                                                            <FiMapPin />

                                                            {trip.destination_name ||
                                                                trip.city ||
                                                                trip.country ||
                                                                "Destination"}

                                                        </p>

                                                        <span>
                                                            {formatDate(
                                                                trip.travel_date
                                                            )}
                                                        </span>

                                                    </div>

                                                </div>

                                            ))}

                                    </div>

                                )}

                            </div>


                            {/* RECENT TRIPS */}

                            <div className="profile-card recent-card">

                                <div className="card-heading">

                                    <div>

                                        <span>
                                            YOUR JOURNEY
                                        </span>

                                        <h2>
                                            Recent Trips
                                        </h2>

                                    </div>

                                    <FiClock />

                                </div>


                                {historyLoading ? (

                                    <div className="small-loading">
                                        Loading trips...
                                    </div>

                                ) : recentTrips.length === 0 ? (

                                    <div className="empty-state">

                                        <FiPackage />

                                        <h3>
                                            No travel history
                                        </h3>

                                        <p>
                                            Start your first adventure today.
                                        </p>

                                    </div>

                                ) : (

                                    <div className="recent-list">

                                        {recentTrips.map(
                                            (trip, index) => (

                                                <div
                                                    className="recent-item"
                                                    key={
                                                        trip.booking_id ||
                                                        trip.id ||
                                                        index
                                                    }
                                                >

                                                    <div className="recent-info">

                                                        <h3>
                                                            {trip.package_name ||
                                                                "Travel Package"}
                                                        </h3>

                                                        <p>

                                                            <FiCalendar />

                                                            {formatDate(
                                                                trip.travel_date
                                                            )}

                                                        </p>

                                                    </div>


                                                    <div className="booking-status">

                                                        <FiCheckCircle />

                                                        <span>
                                                            {trip.booking_status ||
                                                                "Pending"}
                                                        </span>

                                                    </div>

                                                </div>

                                            )
                                        )}

                                    </div>

                                )}

                            </div>


                        </section>

                    )}


                    {/* WISHLIST */}

                    {activeTab === "wishlist" && (

                        <section className="full-profile-card">

                            <div className="card-heading">

                                <div>

                                    <span>
                                        SAVED FOR LATER
                                    </span>

                                    <h2>
                                        My Wishlist
                                    </h2>

                                </div>

                                <FiHeart />

                            </div>


                            {wishlistLoading ? (

                                <div className="large-empty">

                                    <div className="profile-spinner"></div>

                                    <p>
                                        Loading wishlist...
                                    </p>

                                </div>

                            ) : wishlist.length === 0 ? (

                                <div className="large-empty">

                                    <FiHeart />

                                    <h3>
                                        Your wishlist is empty
                                    </h3>

                                    <p>
                                        Save your favorite packages here.
                                    </p>

                                    <Link to="/packages">
                                        Explore Packages
                                    </Link>

                                </div>

                            ) : (

                                <div className="wishlist-grid">

                                    {wishlist.map(
                                        (item, index) => (

                                            <div
                                                className="wishlist-card"
                                                key={
                                                    item.wishlist_id ||
                                                    item.package_id ||
                                                    index
                                                }
                                            >

                                                <div className="wishlist-content">

                                                    <h3>
                                                        {item.package_name ||
                                                            "Travel Package"}
                                                    </h3>

                                                    <p>

                                                        <FiMapPin />

                                                        {item.destination_name ||
                                                            item.city ||
                                                            item.country ||
                                                            "Destination"}

                                                    </p>


                                                   <div className="wishlist-bottom">
    <strong>
        ₹{formatMoney(item.price)}
    </strong>

    <button
        type="button"
        className="wishlist-remove-btn"
        onClick={() =>
            removeWishlist(item.package_id)
        }
    >
        Remove
    </button>
</div>
                                                </div>

                                            </div>

                                        )
                                    )}

                                </div>

                            )}

                        </section>

                    )}


                    {/* HISTORY */}

                    {activeTab === "history" && (

                        <section className="full-profile-card">

                            <div className="card-heading">

                                <div>

                                    <span>
                                        YOUR ADVENTURES
                                    </span>

                                    <h2>
                                        Travel History
                                    </h2>

                                </div>

                                <FiClock />

                            </div>


                            <button
                                className="profile-refresh-btn"
                                onClick={() =>
                                    loadAllData(true)
                                }
                                disabled={refreshing}
                            >

                                <FiRefreshCw
                                    className={
                                        refreshing
                                            ? "refreshing-icon"
                                            : ""
                                    }
                                />

                                {refreshing
                                    ? "Refreshing..."
                                    : "Refresh Data"}

                            </button>


                            {historyLoading ? (

                                <div className="large-empty">

                                    <div className="profile-spinner"></div>

                                    <p>
                                        Loading travel history...
                                    </p>

                                </div>

                            ) : history.length === 0 ? (

                                <div className="large-empty">

                                    <FiCompass />

                                    <h3>
                                        No trips yet
                                    </h3>

                                    <p>
                                        Your travel story starts here.
                                    </p>

                                    <Link to="/packages">
                                        Discover Your Next Trip
                                    </Link>

                                </div>

                            ) : (

                                <div className="history-list">

                                    {history.map(
                                        (trip, index) => (

                                            <div
                                                className="history-item"
                                                key={
                                                    trip.booking_id ||
                                                    trip.id ||
                                                    index
                                                }
                                            >

                                                <div className="history-info">

                                                    <span>

                                                        BOOKING #

                                                        {trip.booking_number ||
                                                            trip.booking_id ||
                                                            trip.id ||
                                                            "N/A"}

                                                    </span>


                                                    <h3>

                                                        {trip.package_name ||
                                                            "Travel Package"}

                                                    </h3>


                                                    <p>

                                                        <FiMapPin />

                                                        {trip.destination_name ||
                                                            trip.city ||
                                                            trip.country ||
                                                            "Destination"}

                                                    </p>

                                                </div>


                                                <div className="history-date">

                                                    <FiCalendar />

                                                    <strong>

                                                        {formatDate(
                                                            trip.travel_date
                                                        )}

                                                    </strong>

                                                </div>


                                                <div className="history-people">

                                                    <FiUser />

                                                    <strong>

                                                        {trip.number_of_people ||
                                                            1}

                                                    </strong>

                                                </div>


                                                <div className="history-amount">

                                                    <strong>

                                                        ₹
                                                        {formatMoney(
                                                            trip.total_amount
                                                        )}

                                                    </strong>


                                                    <small>

                                                        {trip.booking_status ||
                                                            "Pending"}

                                                    </small>

                                                </div>

                                            </div>

                                        )
                                    )}

                                </div>

                            )}

                        </section>

                    )}


                </div>

            </main>


            {/* FOOTER */}

           <Footer />

        </div>

    );

}

export default Profile;

