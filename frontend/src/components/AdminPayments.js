import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
    FiHome,
    FiMapPin,
    FiPackage,
    FiCalendar,
    FiUsers,
    FiCreditCard,
    FiBarChart2,
    FiSettings,
    FiLogOut,
    FiBell,
    FiSearch,
    FiDollarSign,
    FiCheckCircle,
    FiClock,
    FiRefreshCw,
    FiEye
} from "react-icons/fi";

import { FaPlane } from "react-icons/fa";

import "./AdminPayments.css";
import AdminSidebar from "./AdminSidebar";


function AdminPayments() {

    // ==========================================
    // STATES
    // ==========================================

    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedPayment, setSelectedPayment] = useState(null);

    // ==========================================
    // FETCH PAYMENTS
    // ==========================================

    const fetchPayments = async () => {

        try {

            setLoading(true);

            const response = await fetch(
                "http://localhost:5000/api/admin/payments"
            );

            const result = await response.json();

            console.log("=================================");
            console.log("PAYMENT API RESPONSE:");
            console.log(result);
            console.log("=================================");


            if (!response.ok) {

                throw new Error(
                    result.message || "Unable to fetch payments"
                );

            }


            if (result.success && Array.isArray(result.data)) {

                setPayments(result.data);

            } else {

                setPayments([]);

            }

        } catch (error) {

            console.error(
                "FETCH PAYMENT ERROR:",
                error
            );

            setPayments([]);

        } finally {

            setLoading(false);

        }

    };


    // ==========================================
    // FETCH DATA WHEN PAGE LOADS
    // ==========================================

    useEffect(() => {

        fetchPayments();

    }, []);


    // ==========================================
    // SEARCH PAYMENTS
    // ==========================================

    const filteredPayments = useMemo(() => {

        const search = searchTerm
            .toLowerCase()
            .trim();


        if (!search) {

            return payments;

        }


        return payments.filter((payment) => {

            return (

                String(
                    payment.booking_number ||
                    payment.booking_id ||
                    ""
                )
                    .toLowerCase()
                    .includes(search)

                ||

                String(payment.full_name || "")
                    .toLowerCase()
                    .includes(search)

                ||

                String(payment.email || "")
                    .toLowerCase()
                    .includes(search)

                ||

                String(payment.package_name || "")
                    .toLowerCase()
                    .includes(search)

                ||

                String(payment.payment_status || "")
                    .toLowerCase()
                    .includes(search)

                ||

                String(payment.transaction_id || "")
                    .toLowerCase()
                    .includes(search)

            );

        });

    }, [payments, searchTerm]);


    // ==========================================
    // PAYMENT STATISTICS
    // ==========================================

    const totalPayments = payments.length;


    const paidPayments = payments.filter(
        (payment) =>
            String(payment.payment_status || "")
                .toLowerCase() === "paid"
    ).length;


    const pendingPayments = payments.filter(
        (payment) =>
            String(payment.payment_status || "")
                .toLowerCase() !== "paid"
    ).length;


    // ==========================================
    // TOTAL REVENUE
    // ==========================================

    const totalRevenue = payments

        .filter(
            (payment) =>
                String(payment.payment_status || "")
                    .toLowerCase() === "paid"
        )

        .reduce(
            (total, payment) => {

                const amount = Number(
                    payment.amount ||
                    payment.booking_total_amount ||
                    payment.total_amount ||
                    0
                );

                return total + amount;

            },

            0
        );


    // ==========================================
    // STATUS CLASS
    // ==========================================

    const getStatusClass = (status) => {

        const value = String(
            status || ""
        ).toLowerCase();


        if (value === "paid") {

            return "avi-payment-paid";

        }


        if (value === "failed") {

            return "avi-payment-failed";

        }


        return "avi-payment-pending";

    };


    // ==========================================
    // FORMAT DATE
    // ==========================================

    const formatDate = (date) => {

        if (!date) {

            return "N/A";

        }


        try {

            return new Date(date)
                .toLocaleDateString(
                    "en-GB"
                );

        } catch {

            return "N/A";

        }

    };


    // ==========================================
    // FORMAT AMOUNT
    // ==========================================

    const formatAmount = (payment) => {

        const amount = Number(

            payment.amount ||

            payment.booking_total_amount ||

            payment.total_amount ||

            0

        );


        return amount.toLocaleString(
            "en-IN",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        );

    };
    // ==========================================
    // GET PACKAGE / DESTINATION NAME
    // ==========================================

    const getPackageOrDestination = (payment) => {

        if (payment.package_name) {
            return payment.package_name;
        }

        if (payment.destination_name) {
            return payment.destination_name;
        }

        if (payment.destination) {
            return payment.destination;
        }

        return "N/A";
    };

    return (

        <div className="avi-admin-page">

            <AdminSidebar />

            {/* ======================================
                MAIN AREA
            ====================================== */}

            <main className="avi-dashboard-area">


                {/* HEADER */}

                <header className="avi-dashboard-header">


                    <div className="avi-header-content">


                        <p className="avi-breadcrumb">

                            AVIORA

                            <span>
                                /
                            </span>

                            Payments

                        </p>


                        <h1>
                            Payment Management
                        </h1>


                        <p className="avi-header-description">

                            Track, manage and monitor all customer booking payments.

                        </p>


                    </div>


                    <div className="avi-header-actions">


                        <button className="avi-notification">

                            <FiBell />

                            <span></span>

                        </button>


                        <div className="avi-header-admin">


                            <div className="avi-header-avatar">

                                A

                            </div>


                            <div className="avi-header-admin-info">


                                <strong>
                                    Administrator
                                </strong>


                                <small>
                                    Admin Panel
                                </small>


                            </div>


                        </div>


                    </div>


                </header>



                {/* ======================================
                    PAYMENT STATISTICS
                ====================================== */}

                <section className="avi-payment-statistics">


                    {/* TOTAL */}

                    <div className="avi-payment-stat-card">


                        <div className="avi-payment-stat-icon">

                            <FiCreditCard />

                        </div>


                        <div>

                            <span>
                                Total Payments
                            </span>

                            <strong>
                                {totalPayments}
                            </strong>

                        </div>


                    </div>



                    {/* PAID */}

                    <div className="avi-payment-stat-card">


                        <div className="avi-payment-stat-icon avi-paid-icon">

                            <FiCheckCircle />

                        </div>


                        <div>

                            <span>
                                Paid
                            </span>

                            <strong>
                                {paidPayments}
                            </strong>

                        </div>


                    </div>



                    {/* PENDING */}

                    <div className="avi-payment-stat-card">


                        <div className="avi-payment-stat-icon avi-pending-icon">

                            <FiClock />

                        </div>


                        <div>

                            <span>
                                Pending
                            </span>

                            <strong>
                                {pendingPayments}
                            </strong>

                        </div>


                    </div>



                    {/* TOTAL REVENUE */}

                    <div className="avi-payment-stat-card">


                        <div className="avi-payment-stat-icon avi-revenue-icon">

                            <FiDollarSign />

                        </div>


                        <div>

                            <span>
                                Total Revenue
                            </span>

                            <strong>

                                ₹
                                {totalRevenue.toLocaleString(
                                    "en-IN",
                                    {
                                        minimumFractionDigits: 2,
                                        maximumFractionDigits: 2
                                    }
                                )}

                            </strong>

                        </div>


                    </div>


                </section>



                {/* ======================================
                    PAYMENT HISTORY
                ====================================== */}

                <section className="avi-payment-history-section">


                    <div className="avi-payment-history-card">


                        {/* CARD HEADER */}

                        <div className="avi-card-heading">


                            <div>

                                <h3>
                                    Payment History
                                </h3>

                                <p>
                                    View and manage all customer transactions.
                                </p>

                            </div>


                            <button
                                className="avi-payment-refresh"
                                onClick={fetchPayments}
                                disabled={loading}
                            >

                                <FiRefreshCw />

                                {loading
                                    ? "Loading..."
                                    : "Refresh"}

                            </button>


                        </div>



                        {/* SEARCH */}

                        <div className="avi-payment-search">


                            <FiSearch />


                            <input
                                type="text"
                                placeholder="Search payment..."
                                value={searchTerm}
                                onChange={(e) =>
                                    setSearchTerm(e.target.value)
                                }
                            />


                        </div>



                        {/* TABLE */}

                        <div className="avi-payment-table-wrapper">


                            {/* TABLE HEADER */}

                            <div className="avi-payment-table-head">


                                <span>
                                    Booking ID
                                </span>

                                <span>
                                    Customer
                                </span>

                                <span>
                                    Package
                                </span>

                                <span>
                                    Travel Date
                                </span>

                                <span>
                                    Amount
                                </span>

                                <span>
                                    Payment
                                </span>

                                <span>
                                    Booking
                                </span>

                                <span>
                                    Action
                                </span>


                            </div>



                            {/* LOADING */}

                            {loading ? (

                                <div className="avi-payment-loading">

                                    Loading payments...

                                </div>

                            ) : filteredPayments.length === 0 ? (

                                <div className="avi-payment-loading">

                                    No payment records found.

                                </div>

                            ) : (

                                filteredPayments.map((payment) => (

                                    <div
                                        className="avi-payment-table-row"
                                        key={
                                            payment.payment_id ||
                                            payment.booking_id
                                        }
                                    >


                                        {/* BOOKING */}

                                        <span className="avi-booking-number">

                                            {payment.booking_number ||

                                                `#${payment.booking_id}`}

                                        </span>



                                        {/* CUSTOMER */}

                                        <div className="avi-payment-customer">


                                            <div className="avi-payment-avatar">

                                                {(payment.full_name || "U")
                                                    .charAt(0)
                                                    .toUpperCase()}

                                            </div>


                                            <div>

                                                <strong>

                                                    {payment.full_name ||
                                                        "Unknown User"}

                                                </strong>


                                                <small>

                                                    {payment.email || ""}

                                                </small>


                                            </div>


                                        </div>



                                        {/* PACKAGE */}



                                        <span className="avi-payment-package-name">
                                            {getPackageOrDestination(payment)}
                                        </span>




                                        {/* TRAVEL DATE */}

                                        <span>

                                            {formatDate(
                                                payment.travel_date
                                            )}

                                        </span>



                                        {/* =====================================
                                            AMOUNT - FIXED HERE
                                        ===================================== */}

                                        <strong className="avi-payment-amount">

                                            ₹{formatAmount(payment)}

                                        </strong>



                                        {/* PAYMENT STATUS */}

                                        <span
                                            className={
                                                getStatusClass(
                                                    payment.payment_status
                                                )
                                            }
                                        >

                                            {payment.payment_status ||
                                                "Pending"}

                                        </span>



                                        {/* BOOKING STATUS */}

                                        <span
                                            className={
                                                String(
                                                    payment.booking_status || ""
                                                ).toLowerCase() === "confirmed"

                                                    ? "avi-booking-confirmed"

                                                    : "avi-booking-pending"
                                            }
                                        >

                                            {payment.booking_status ||
                                                "Pending"}

                                        </span>



                                        {/* ACTION */}
                                        <button
                                            className="avi-payment-view"
                                            title="View Payment Details"
                                            onClick={() => setSelectedPayment(payment)}
                                        >
                                            <FiEye />
                                        </button>


                                    </div>

                                ))

                            )}


                        </div>


                    </div>
                    {/* ==========================================
    PAYMENT DETAILS POPUP
========================================== */}

                    {selectedPayment && (

                        <div
                            className="avi-payment-modal-overlay"
                            onClick={() => setSelectedPayment(null)}
                        >

                            <div
                                className="avi-payment-modal"
                                onClick={(e) => e.stopPropagation()}
                            >

                                {/* MODAL HEADER */}

                                <div className="avi-payment-modal-header">

                                    <div>

                                        <span className="avi-payment-modal-label">
                                            PAYMENT DETAILS
                                        </span>

                                        <h2>
                                            Transaction Details
                                        </h2>

                                    </div>

                                    <button
                                        className="avi-payment-modal-close"
                                        onClick={() => setSelectedPayment(null)}
                                        title="Close"
                                    >
                                        ×
                                    </button>

                                </div>


                                {/* PAYMENT STATUS */}

                                <div className="avi-payment-modal-status">

                                    <span
                                        className={getStatusClass(
                                            selectedPayment.payment_status
                                        )}
                                    >
                                        {selectedPayment.payment_status || "Pending"}
                                    </span>

                                </div>


                                {/* CUSTOMER */}

                                <div className="avi-payment-detail-section">

                                    <h3>
                                        Customer Information
                                    </h3>

                                    <div className="avi-payment-detail-grid">

                                        <div className="avi-payment-detail-item">

                                            <span>
                                                Customer Name
                                            </span>

                                            <strong>
                                                {selectedPayment.full_name ||
                                                    "Unknown User"}
                                            </strong>

                                        </div>


                                        <div className="avi-payment-detail-item">

                                            <span>
                                                Email
                                            </span>

                                            <strong>
                                                {selectedPayment.email || "N/A"}
                                            </strong>

                                        </div>


                                        <div className="avi-payment-detail-item">

                                            <span>
                                                Phone
                                            </span>

                                            <strong>
                                                {selectedPayment.phoneno ||
                                                    selectedPayment.phone ||
                                                    selectedPayment.mobile ||
                                                    "N/A"}
                                            </strong>

                                        </div>

                                    </div>

                                </div>


                                {/* BOOKING */}

                                <div className="avi-payment-detail-section">

                                    <h3>
                                        Booking Information
                                    </h3>

                                    <div className="avi-payment-detail-grid">

                                        <div className="avi-payment-detail-item">

                                            <span>
                                                Booking ID
                                            </span>

                                            <strong>
                                                {selectedPayment.booking_number ||
                                                    `#${selectedPayment.booking_id}`}
                                            </strong>

                                        </div>


                                        <div className="avi-payment-detail-item">

                                            <span>
                                                Package / Destination
                                            </span>

                                            <strong>
                                                {getPackageOrDestination(
                                                    selectedPayment
                                                )}
                                            </strong>

                                        </div>


                                        <div className="avi-payment-detail-item">

                                            <span>
                                                Travel Date
                                            </span>

                                            <strong>
                                                {formatDate(
                                                    selectedPayment.travel_date
                                                )}
                                            </strong>

                                        </div>


                                        <div className="avi-payment-detail-item">

                                            <span>
                                                Booking Status
                                            </span>

                                            <strong>
                                                {selectedPayment.booking_status ||
                                                    "Pending"}
                                            </strong>

                                        </div>

                                    </div>

                                </div>


                                {/* PAYMENT */}

                                <div className="avi-payment-detail-section">

                                    <h3>
                                        Payment Information
                                    </h3>

                                    <div className="avi-payment-detail-grid">

                                        <div className="avi-payment-detail-item">

                                            <span>
                                                Amount
                                            </span>

                                            <strong className="avi-payment-modal-amount">
                                                ₹{formatAmount(selectedPayment)}
                                            </strong>

                                        </div>


                                        <div className="avi-payment-detail-item">

                                            <span>
                                                Payment Status
                                            </span>

                                            <strong>
                                                {selectedPayment.payment_status ||
                                                    "Pending"}
                                            </strong>

                                        </div>


                                        <div className="avi-payment-detail-item">

                                            <span>
                                                Transaction ID
                                            </span>

                                            <strong>
                                                {selectedPayment.transaction_id ||
                                                    "N/A"}
                                            </strong>

                                        </div>
                                        <div className="avi-payment-detail-item">

                                            <span>
                                                Payment Method
                                            </span>

                                            <strong>
                                                {selectedPayment.payment_method ||
                                                    "N/A"}
                                            </strong>

                                        </div>

                                        <div className="avi-payment-detail-item">

                                            <span>
                                                Payment Date
                                            </span>

                                            <strong>
                                                {formatDate(
                                                    selectedPayment.payment_date ||
                                                    selectedPayment.created_at ||
                                                    selectedPayment.paid_at
                                                )}
                                            </strong>

                                        </div>

                                    </div>

                                </div>


                                {/* FOOTER */}

                                <div className="avi-payment-modal-footer">

                                    <button
                                        className="avi-payment-modal-close-btn"
                                        onClick={() => setSelectedPayment(null)}
                                    >
                                        Close
                                    </button>

                                </div>

                            </div>

                        </div>

                    )}

                </section>



                {/* FOOTER */}

                <footer className="avi-dashboard-footer">


                    <span>
                        © 2026 AVIORA Travels
                    </span>


                    <span>
                        Payment Management • Secure System
                    </span>


                </footer>


            </main>


        </div>

    );

}


export default AdminPayments;