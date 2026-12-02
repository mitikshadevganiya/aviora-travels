import React from "react";
import { NavLink } from "react-router-dom";
import "./AdminSidebar.css";

import {
    FiHome,
    FiUsers,
    FiMapPin,
    FiPackage,
    FiCalendar,
    FiSettings,
    FiLogOut,
    FiCreditCard
} from "react-icons/fi";

import { FaPlane, FaChartLine } from "react-icons/fa";


function AdminSidebar() {

    // Active link styling
    const getNavClass = ({ isActive }) =>
        isActive
            ? "avi-nav-item avi-nav-active"
            : "avi-nav-item";


    return (

        <aside className="avi-sidebar">

            {/* LOGO */}

            <div className="avi-brand">

                <div className="avi-brand-icon">
                    <FaPlane />
                </div>

                <div className="avi-brand-text">
                    <h2>AVIORA</h2>
                    <span>Travels</span>
                </div>

            </div>


            {/* MAIN MENU */}

            <div className="avi-menu-heading">
                MAIN MENU
            </div>


            <nav className="avi-navigation">

                <NavLink
                    to="/admin-dashboard"
                    className={getNavClass}
                >
                    <FiHome />
                    <span>Dashboard</span>
                </NavLink>


                <NavLink
                    to="/manage-destination"
                    className={getNavClass}
                >
                    <FiMapPin />
                    <span>Destinations</span>
                </NavLink>


                <NavLink
                    to="/admin-package"
                    className={getNavClass}
                >
                    <FiPackage />
                    <span>Packages</span>
                </NavLink>


                <NavLink
                    to="/admin-manage-booking"
                    className={getNavClass}
                >
                    <FiCalendar />
                    <span>Manage Booking</span>
                </NavLink>


                <NavLink
                    to="/manage-user"
                    className={getNavClass}
                >
                    <FiUsers />
                    <span>Manage Users</span>
                </NavLink>


                {/* MANAGEMENT */}

                <div className="avi-menu-heading avi-second-heading">
                    MANAGEMENT
                </div>


                <NavLink
                    to="/admin-payments"
                    className={getNavClass}
                >
                    <FiCreditCard />
                    <span>Payments</span>
                </NavLink>


                <NavLink
                    to="/report"
                    className={getNavClass}
                >
                    <FaChartLine />
                    <span>Reports</span>
                </NavLink>


                <NavLink
                    to="/setting"
                    className={getNavClass}
                >
                    <FiSettings />
                    <span>Settings</span>
                </NavLink>

            </nav>


            {/* SIDEBAR BOTTOM */}

            <div className="avi-sidebar-bottom">

                <div className="avi-admin-user">

                    <div className="avi-user-avatar">
                        A
                    </div>

                    <div className="avi-user-details">
                        <h4>Admin</h4>
                        <span>Administrator</span>
                    </div>

                </div>


                <NavLink
                    to="/"
                    className="avi-logout"
                >

                    <FiLogOut />

                    <span>Logout</span>

                </NavLink>

            </div>

        </aside>

    );
}

export default AdminSidebar;