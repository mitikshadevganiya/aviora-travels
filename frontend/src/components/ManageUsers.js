import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AdminSidebar from "./AdminSidebar";
import {
    FiGrid,
    FiMapPin,
    FiPackage,
    FiCalendar,
    FiUsers,
    FiCreditCard,
    FiBarChart2,
    FiSettings,
    FiLogOut,
    FiMenu,
    FiX,
    FiSearch,
    FiRefreshCw,
    FiUserCheck,
    FiUserX
} from "react-icons/fi";

import "./ManageUsers.css";


const ManageUsers = () => {

    // =====================================================
    // STATE
    // =====================================================

    const [users, setUsers] = useState([]);

    const [activeUsers, setActiveUsers] = useState([]);

    const [loadingUsers, setLoadingUsers] = useState(true);

    const [searchTerm, setSearchTerm] = useState("");

    const [sidebarOpen, setSidebarOpen] = useState(false);

    const [updatingUserId, setUpdatingUserId] = useState(null);


    // =====================================================
    // FETCH ALL USERS
    // =====================================================

    const fetchUsers = async () => {

        try {

            setLoadingUsers(true);

            const response = await fetch(
                "http://localhost:5000/users"
            );

            if (!response.ok) {
                throw new Error("Failed to fetch users");
            }

            const data = await response.json();

            console.log("Users API response:", data);

            if (data.success) {

                setUsers(data.users || []);

            } else {

                setUsers([]);

                console.error(data.message);

            }

        } catch (error) {

            console.error(
                "Error fetching users:",
                error
            );

            setUsers([]);

        } finally {

            setLoadingUsers(false);

        }
    };


    // =====================================================
    // FETCH ACTIVE / ONLINE USERS
    // =====================================================

    const fetchActiveUsers = async () => {

        try {

            const response = await fetch(
                "http://localhost:5000/active-users"
            );

            if (!response.ok) {
                throw new Error(
                    "Failed to fetch active users"
                );
            }

            const data = await response.json();

            if (data.success) {

                setActiveUsers(data.users || []);

            }

        } catch (error) {

            console.error(
                "Error fetching active users:",
                error
            );

            setActiveUsers([]);

        }
    };


    // =====================================================
    // INITIAL LOAD + AUTO REFRESH
    // =====================================================

    useEffect(() => {

        fetchUsers();

        fetchActiveUsers();

        const interval = setInterval(() => {

            fetchUsers();

            fetchActiveUsers();

        }, 5000);


        return () => {
            clearInterval(interval);
        };

    }, []);


    // =====================================================
    // ACTIVATE / DEACTIVATE USER
    // =====================================================

    const handleAccountStatusChange = async (
        userId,
        currentStatus,
        userName
    ) => {

        const newStatus =
            currentStatus === "Active"
                ? "Deactivated"
                : "Active";


        // -------------------------------------------------
        // CONFIRM ACTION
        // -------------------------------------------------

        const actionText =
            newStatus === "Deactivated"
                ? "deactivate"
                : "activate";


        const confirmed = window.confirm(
            `Are you sure you want to ${actionText} ${userName}'s account?`
        );


        if (!confirmed) {
            return;
        }


        try {

            setUpdatingUserId(userId);


            const response = await fetch(
                `http://localhost:5000/users/${userId}/status`,
                {
                    method: "PUT",

                    headers: {
                        "Content-Type": "application/json"
                    },

                    body: JSON.stringify({
                        account_status: newStatus
                    })
                }
            );


            const data = await response.json();


            if (!response.ok || !data.success) {

                throw new Error(
                    data.message ||
                    "Failed to update account status"
                );

            }


            // -------------------------------------------------
            // UPDATE UI IMMEDIATELY
            // -------------------------------------------------

            setUsers((previousUsers) =>
                previousUsers.map((user) =>
                    user.user_id === userId
                        ? {
                            ...user,
                            account_status:
                                newStatus
                        }
                        : user
                )
            );


            // -------------------------------------------------
            // IF DEACTIVATED, REMOVE FROM ONLINE LIST
            // -------------------------------------------------

            if (newStatus === "Deactivated") {

                setActiveUsers((previousUsers) =>
                    previousUsers.filter(
                        (user) =>
                            user.user_id !== userId
                    )
                );

            }


        } catch (error) {

            console.error(
                "Account status update error:",
                error
            );

            alert(
                error.message ||
                "Failed to update user account."
            );

        } finally {

            setUpdatingUserId(null);

        }
    };


    // =====================================================
    // SEARCH USERS
    // =====================================================

    const filteredUsers = users.filter(
        (user, index) => {

            const search =
                searchTerm
                    .toLowerCase()
                    .trim();


            if (!search) {
                return true;
            }


            const id =
                String(
                    user.user_id ||
                    index + 1
                ).toLowerCase();


            const name =
                `${user.fname || ""} ${user.lname || ""}`
                    .toLowerCase();


            const email =
                String(
                    user.email || ""
                ).toLowerCase();


            const mobile =
                String(
                    user.mobile || ""
                ).toLowerCase();


            const country =
                String(
                    user.country || ""
                ).toLowerCase();


            const dob =
                user.dob
                    ? new Date(
                        user.dob
                    )
                        .toLocaleDateString(
                            "en-GB"
                        )
                        .toLowerCase()
                    : "";


            const onlineStatus =
                user.is_active
                    ? "online"
                    : "offline";


            const accountStatus =
                String(
                    user.account_status || ""
                ).toLowerCase();


            return (

                id.includes(search) ||

                name.includes(search) ||

                email.includes(search) ||

                mobile.includes(search) ||

                country.includes(search) ||

                dob.includes(search) ||

                onlineStatus.includes(search) ||

                accountStatus.includes(search)

            );

        }
    );


    // =====================================================
    // COUNTS
    // =====================================================

    const totalUsers = users.length;


    const onlineUsers = users.filter(
        (user) =>
            Number(user.is_active) === 1 &&
            user.account_status === "Active"
    ).length;


    const offlineUsers = users.filter(
        (user) =>
            Number(user.is_active) !== 1 &&
            user.account_status === "Active"
    ).length;


    const deactivatedUsers = users.filter(
        (user) =>
            user.account_status === "Deactivated"
    ).length;


    // =====================================================
    // FORMAT DATE
    // =====================================================

    const formatDate = (date) => {

        if (!date) {
            return "N/A";
        }

        const parsedDate = new Date(date);

        if (Number.isNaN(parsedDate.getTime())) {
            return "N/A";
        }

        return parsedDate.toLocaleDateString(
            "en-GB"
        );
    };


    // =====================================================
    // GET INITIAL
    // =====================================================

    const getInitial = (fname) => {

        if (!fname) {
            return "U";
        }

        return fname
            .charAt(0)
            .toUpperCase();

    };


    // =====================================================
    // CLOSE MOBILE SIDEBAR
    // =====================================================

    const closeSidebar = () => {
        setSidebarOpen(false);
    };


    // =====================================================
    // RENDER
    // =====================================================

    return (

        <div className="avi-users-page">


            <AdminSidebar />
            {/* =================================================
                MOBILE OVERLAY
            ================================================= */}

            {sidebarOpen && (

                <div
                    className="avi-users-overlay"
                    onClick={closeSidebar}
                />

            )}


            {/* =================================================
                MAIN CONTENT
            ================================================= */}

            <main className="avi-users-main">


                {/* =================================================
                    TOP BAR
                ================================================= */}

                <header className="avi-users-topbar">

                    <button
                        className="avi-users-menu-button"
                        onClick={() =>
                            setSidebarOpen(true)
                        }
                    >
                        <FiMenu />
                    </button>


                    <div className="avi-users-page-heading">

                        <span>
                            USER MANAGEMENT
                        </span>

                        <h1>
                            Manage Users
                        </h1>

                    </div>


                    <button
                        className="avi-users-refresh-button"
                        onClick={() => {
                            fetchUsers();
                            fetchActiveUsers();
                        }}
                        title="Refresh users"
                    >

                        <FiRefreshCw />

                        <span>
                            Refresh
                        </span>

                    </button>

                </header>


                {/* =================================================
                    CONTENT
                ================================================= */}

                <section className="avi-users-content">


                    {/* =================================================
                        INTRO
                    ================================================= */}

                    <div className="avi-users-intro">

                        <div>

                            <h2>
                                Registered Users
                            </h2>

                            <p>
                                View and manage all
                                registered Aviora users.
                            </p>

                        </div>


                        {/* Search */}

                        <div className="avi-users-search">

                            <FiSearch />

                            <input
                                type="text"
                                placeholder="Search users..."
                                value={searchTerm}
                                onChange={(event) =>
                                    setSearchTerm(
                                        event.target.value
                                    )
                                }
                            />

                        </div>

                    </div>


                    {/* =================================================
                        STAT CARDS
                    ================================================= */}

                    <div className="avi-users-stats">


                        {/* Total */}

                        <div className="avi-users-stat-card">

                            <div className="avi-users-stat-icon total">
                                <FiUsers />
                            </div>

                            <div>

                                <span>
                                    Total Users
                                </span>

                                <strong>
                                    {totalUsers}
                                </strong>

                            </div>

                        </div>


                        {/* Online */}

                        <div className="avi-users-stat-card">

                            <div className="avi-users-stat-icon online">
                                <FiUserCheck />
                            </div>

                            <div>

                                <span>
                                    Online
                                </span>

                                <strong>
                                    {onlineUsers}
                                </strong>

                            </div>

                        </div>


                        {/* Offline */}

                        <div className="avi-users-stat-card">

                            <div className="avi-users-stat-icon offline">
                                <FiUsers />
                            </div>

                            <div>

                                <span>
                                    Offline
                                </span>

                                <strong>
                                    {offlineUsers}
                                </strong>

                            </div>

                        </div>


                        {/* Deactivated */}

                        <div className="avi-users-stat-card">

                            <div className="avi-users-stat-icon deactivated">
                                <FiUserX />
                            </div>

                            <div>

                                <span>
                                    Deactivated
                                </span>

                                <strong>
                                    {deactivatedUsers}
                                </strong>

                            </div>

                        </div>

                    </div>


                    {/* =================================================
                        USERS TABLE
                    ================================================= */}

                    <div className="avi-users-table-card">


                        <div className="avi-users-table-header">

                            <div>

                                <h3>
                                    All Users
                                </h3>

                                <span>
                                    {filteredUsers.length}{" "}
                                    user
                                    {filteredUsers.length !== 1
                                        ? "s"
                                        : ""}
                                </span>

                            </div>

                        </div>


                        {loadingUsers ? (

                            <div className="avi-users-state">

                                <div className="avi-users-loader" />

                                <p>
                                    Loading users...
                                </p>

                            </div>

                        ) : filteredUsers.length === 0 ? (

                            <div className="avi-users-state">

                                <div className="avi-users-empty-icon">
                                    <FiUsers />
                                </div>

                                <h3>
                                    {searchTerm
                                        ? "No users found"
                                        : "No registered users"}
                                </h3>

                                <p>
                                    {searchTerm
                                        ? "Try changing your search."
                                        : "Registered users will appear here."}
                                </p>

                            </div>

                        ) : (

                            <div className="avi-users-table-wrapper">

                                <table className="avi-users-table">

                                    <thead>

                                        <tr>

                                            <th>
                                                ID
                                            </th>

                                            <th>
                                                CUSTOMER
                                            </th>

                                            <th>
                                                EMAIL
                                            </th>

                                            <th>
                                                MOBILE
                                            </th>

                                            <th>
                                                COUNTRY
                                            </th>

                                            <th>
                                                DOB
                                            </th>

                                            <th>
                                                PRESENCE
                                            </th>

                                            <th>
                                                ACCOUNT
                                            </th>

                                            <th>
                                                ACTION
                                            </th>

                                        </tr>

                                    </thead>


                                    <tbody>

                                        {filteredUsers.map(
                                            (user, index) => {

                                                const isOnline =
                                                    Number(
                                                        user.is_active
                                                    ) === 1;

                                                const isDeactivated =
                                                    user.account_status ===
                                                    "Deactivated";

                                                const userName =
                                                    `${user.fname || ""} ${user.lname || ""}`
                                                        .trim() ||
                                                    "User";


                                                return (

                                                    <tr
                                                        key={
                                                            user.user_id ||
                                                            user.email ||
                                                            index
                                                        }
                                                        className="avi-users-table-row"
                                                    >


                                                        {/* ID */}

                                                        <td>

                                                            <span className="avi-users-id">
                                                                {user.user_id ||
                                                                    index +
                                                                    1}
                                                            </span>

                                                        </td>


                                                        {/* CUSTOMER */}

                                                        <td>

                                                            <div className="avi-users-customer">

                                                                <div className="avi-users-customer-avatar">

                                                                    {getInitial(
                                                                        user.fname
                                                                    )}

                                                                </div>


                                                                <div className="avi-users-customer-info">

                                                                    <strong>
                                                                        {userName}
                                                                    </strong>

                                                                    <span>
                                                                        Registered User
                                                                    </span>

                                                                </div>

                                                            </div>

                                                        </td>


                                                        {/* EMAIL */}

                                                        <td>

                                                            <span className="avi-users-email">

                                                                {user.email ||
                                                                    "N/A"}

                                                            </span>

                                                        </td>


                                                        {/* MOBILE */}

                                                        <td>

                                                            {user.mobile ||
                                                                "N/A"}

                                                        </td>


                                                        {/* COUNTRY */}

                                                        <td>

                                                            {user.country ||
                                                                "N/A"}

                                                        </td>


                                                        {/* DOB */}

                                                        <td>

                                                            {formatDate(
                                                                user.dob
                                                            )}

                                                        </td>


                                                        {/* PRESENCE */}

                                                        <td>

                                                            <span
                                                                className={
                                                                    isOnline
                                                                        ? "avi-users-status-online"
                                                                        : "avi-users-status-offline"
                                                                }
                                                            >

                                                                <span className="avi-users-status-dot" />

                                                                {isOnline
                                                                    ? "Online"
                                                                    : "Offline"}

                                                            </span>

                                                        </td>


                                                        {/* ACCOUNT STATUS */}

                                                        <td>

                                                            <span
                                                                className={
                                                                    isDeactivated
                                                                        ? "avi-users-account-deactivated"
                                                                        : "avi-users-account-active"
                                                                }
                                                            >

                                                                {isDeactivated
                                                                    ? "Deactivated"
                                                                    : "Active"}

                                                            </span>

                                                        </td>


                                                        {/* ACTION */}

                                                        <td>

                                                            <button
                                                                className={
                                                                    isDeactivated
                                                                        ? "avi-users-action-button activate"
                                                                        : "avi-users-action-button deactivate"
                                                                }
                                                                disabled={
                                                                    updatingUserId ===
                                                                    user.user_id
                                                                }
                                                                onClick={() =>
                                                                    handleAccountStatusChange(
                                                                        user.user_id,
                                                                        user.account_status,
                                                                        userName
                                                                    )
                                                                }
                                                            >

                                                                {updatingUserId ===
                                                                user.user_id ? (

                                                                    <FiRefreshCw className="avi-users-action-loading" />

                                                                ) : isDeactivated ? (

                                                                    <>
                                                                        <FiUserCheck />

                                                                        <span>
                                                                            Activate
                                                                        </span>
                                                                    </>

                                                                ) : (

                                                                    <>
                                                                        <FiUserX />

                                                                        <span>
                                                                            Deactivate
                                                                        </span>
                                                                    </>

                                                                )}

                                                            </button>

                                                        </td>

                                                    </tr>

                                                );

                                            }
                                        )}

                                    </tbody>

                                </table>

                            </div>

                        )}

                    </div>


                    {/* =================================================
                        INFORMATION NOTE
                    ================================================= */}

                    <div className="avi-users-info-note">

                        <div className="avi-users-info-icon">
                            i
                        </div>

                        <div>

                            <strong>
                                Account management
                            </strong>

                            <p>
                                Deactivating an account prevents
                                the user from accessing Aviora,
                                while preserving their bookings,
                                payments and account history.
                            </p>

                        </div>

                    </div>

                </section>

            </main>

        </div>

    );
};

export default ManageUsers;