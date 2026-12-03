import React from "react";



import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";

import Home from "./components/Home";
import ExploeDestination from "./components/ExploeDestination";
import DestinationDetails from "./components/DestinationDetails";
import Login from "./components/Login";
import Register from "./components/Register";
import Package from "./components/Package";
import PackageDetails from "./components/PackageDetails";
import Profile from "./components/Profile";
import BookNow from "./components/BookNow";
import ContactUs from "./components/Contactus";
import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import AdminManageBooking from "./components/AdminManageBooking";
import AdminPayments from "./components/AdminPayments";
import Payment from "./components/Payment";
import Report from "./components/Report";
import AdminPackageDetails from "./components/AdminPackageDetails"
import ManagePackage from "./components/ManagePackage"

import ManageDestination from "./components/ManageDestination"
import ManageUsers from "./components/ManageUsers"
import Settings from "./components/Settings"

// =====================================================
// APP
// =====================================================

function App() {

    return (

        <BrowserRouter>

            <Routes>


                {/* =========================================
                    HOME
                ========================================= */}

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route 
                     path="/admin-login" 
                     element={<AdminLogin />} 
                />

                <Route 
                    path="/admin-dashboard" 
                    element={<AdminDashboard/>} 
                />

                <Route
                    path="/admin-manage-booking"
                    element={<AdminManageBooking />}
                />
                 <Route
                    path="/admin-package"
                    element={<ManagePackage />}
                />
                <Route
                    path="/admin-payments"
                    element={<AdminPayments />}
                />
                <Route
                    path="/manage-destination"
                    element={<ManageDestination />}
                />
                 <Route
                    path="/manage-user"
                    element={<ManageUsers />}
                />
                 <Route
                    path="/setting"
                    element={<Settings />}
                />
                  <Route
                    path="/packagedetails"
                    element={<PackageDetails />}
                />
                <Route
                    path="/report"
                    element={<Report />}
                />
                {/* =========================================
                    LOGIN
                ========================================= */}

                <Route
                    path="/login"
                    element={<Login />}
                />


                {/* =========================================
                    REGISTER
                ========================================= */}

                <Route
                    path="/register"
                    element={<Register />}
                />


                {/* =========================================
                    EXPLORE
                ========================================= */}

                <Route
                    path="/explore"
                    element={<ExploeDestination />}
                />


                {/* =========================================
                    DESTINATION DETAILS
                ========================================= */}

                <Route
                    path="/destination/:slug"
                    element={<DestinationDetails />}
                />


                <Route
                    path="/booking/:slug"
                    element={<BookNow />}
                />

                <Route
                    path="/booking/package/:packageCode"
                    element={<BookNow />}
                />
                {/* =========================================
                    ALL PACKAGES
                ========================================= */}

                 <Route
                    path="/packages"
                    element={<Package />}
                />

                {/* =========================================
                    PACKAGE DETAILS
                ========================================= */}

                <Route
                    path="/package/:packageCode"
                    element={<PackageDetails />}
                />
                {/* =========================================
                    PROFILE
                ========================================= */}

                <Route 
                     path="/profile" 
                     element={<Profile />} 
                />
                {/* =========================================
                    PAYMENT
                ========================================= */}

                <Route
                    path="/payment"
                    element={<Payment />}
                />
                {/* =========================================
                    CONTACT US
                ========================================= */}

                <Route 
                    path="/contact" 
                    element={<ContactUs />} 
                />        

                {/* =========================================
                    404
                ========================================= */}

                <Route
                    path="*"
                    element={

                        <div
                            style={{
                                textAlign: "center",
                                padding: "100px"
                            }}
                        >

                            <h1>
                                404
                            </h1>

                            <p>
                                Page not found.
                            </p>

                        </div>

                    }
                />

            </Routes>

        </BrowserRouter>

    );

}


export default App;