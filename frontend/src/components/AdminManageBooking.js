import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

import {
  FiHome,
  FiMapPin,
  FiBox,
  FiCalendar,
  FiUsers,
  FiCreditCard,
  FiBarChart2,
  FiSearch,
  FiBell,
  FiPlus,
  FiEdit3,
  FiTrash2,
  FiX,
  FiSave,
  FiLogOut,
  FiMenu,
  FiChevronDown,
  FiEye,
} from "react-icons/fi";

import { FaPlane } from "react-icons/fa";

import "./AdminManageBooking.css";
import AdminSidebar from "./AdminSidebar";

const API_URL = "http://localhost:5000/api/bookings";

const AdminManageBooking = () => {
  const navigate = useNavigate();

  const [bookings, setBookings] = useState([]);
  const [packages, setPackages] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [showModal, setShowModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [editingBooking, setEditingBooking] = useState(null);

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    package_id: "",
    travel_date: "",
    number_of_people: 1,
    total_amount: "",
    booking_status: "Pending",
    payment_status: "Pending",
    special_request: "",
  });

  // =====================================================
  // GET BOOKINGS
  // =====================================================
  const fetchBookings = async () => {
    try {
      setLoading(true);

      const response = await axios.get(API_URL);

      console.log("FULL BOOKING RESPONSE:", response.data);

      const bookingData = Array.isArray(response.data)
        ? response.data
        : response.data.data || response.data.bookings || [];

      console.log("FINAL BOOKINGS:", bookingData);

      setBookings(bookingData);
    } catch (error) {
      console.error("Error fetching bookings:", error);
      alert("Unable to load bookings.");
    } finally {
      setLoading(false);
    }
  };
  // =====================================================
  // GET PACKAGES
  // =====================================================

  const fetchPackages = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/packages"
      );

      setPackages(response.data);
    } catch (error) {
      console.error("Error fetching packages:", error);
    }
  };

  useEffect(() => {
    fetchBookings();
    fetchPackages();
  }, []);

  // =====================================================
  // FILTER BOOKINGS
  // =====================================================

  const filteredBookings = bookings.filter((booking) => {
    const searchText = search.trim().toLowerCase();

    if (!searchText) return true;

    return (
      (booking.full_name || "").toLowerCase().includes(searchText) ||
      (booking.email || "").toLowerCase().includes(searchText) ||
      String(booking.booking_id || "").includes(searchText) ||
      String(booking.booking_number || "").toLowerCase().includes(searchText) ||
      (booking.package_name || "").toLowerCase().includes(searchText)
    );
  });

  // =====================================================
  // HANDLE INPUT
  // =====================================================

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // =====================================================
  // OPEN BOOKING DETAILS
  // =====================================================

  const openDetailsModal = (booking) => {
    setSelectedBooking(booking);
    setShowDetailsModal(true);
  };

  // =====================================================
  // OPEN ADD MODAL
  // =====================================================

  const openAddModal = () => {
    setEditingBooking(null);

    setFormData({
      full_name: "",
      email: "",
      phone: "",
      package_id: "",
      travel_date: "",
      number_of_people: 1,
      total_amount: "",
      booking_status: "Pending",
      payment_status: "Pending",
      special_request: "",
    });

    setShowModal(true);
  };

  // =====================================================
  // OPEN EDIT MODAL
  // =====================================================

  const openEditModal = (booking) => {
    setEditingBooking(booking);

    setFormData({
      full_name: booking.full_name || "",
      email: booking.email || "",
      phone: booking.phone || "",
      package_id: booking.package_id || "",
      travel_date: booking.travel_date
        ? booking.travel_date.split("T")[0]
        : "",
      number_of_people: booking.number_of_people || 1,
      total_amount: booking.total_amount || "",
      booking_status: booking.booking_status || "Pending",
      payment_status: booking.payment_status || "Pending",
      special_request:
        booking.special_request ||
        booking.special_reaquest ||
        "",
    });

    setShowModal(true);
  };

  // =====================================================
  // INSERT / UPDATE BOOKING
  // =====================================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingBooking) {
        await axios.put(
          `${API_URL}/${editingBooking.booking_id}`,
          formData
        );

        alert("Booking updated successfully!");
      } else {
        await axios.post(API_URL, formData);

        alert("Booking created successfully!");
      }

      setShowModal(false);

      // Refresh immediately from database
      fetchBookings();
    } catch (error) {
      console.error("Booking save error:", error);

      alert(
        error.response?.data?.message ||
        "Something went wrong while saving booking."
      );
    }
  };

  // =====================================================
  // DELETE BOOKING
  // =====================================================

  const handleDelete = async (booking) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete booking #${booking.booking_number || booking.booking_id}?`
    );

    if (!confirmDelete) return;

    try {
      await axios.delete(
        `${API_URL}/${booking.booking_id}`
      );

      alert("Booking deleted successfully!");

      // Refresh immediately
      fetchBookings();
    } catch (error) {
      console.error("Delete error:", error);

      alert(
        error.response?.data?.message ||
        "Unable to delete booking."
      );
    }
  };

  // =====================================================
  // STATUS CLASS
  // =====================================================

  const getBookingStatusClass = (status) => {
    const value = status?.toLowerCase();

    if (value === "confirmed") return "status-confirmed";

    if (value === "cancelled") return "status-cancelled";

    return "status-pending";
  };

  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");

    navigate("/login");
  };

  return (
    <div className="amb-page">
      <AdminSidebar />

      {/* ================================================= */}
      {/* MAIN AREA */}
      {/* ================================================= */}

      <main className="amb-main">

        {/* HEADER */}

        <header className="amb-header">

          <div className="amb-header-left">

            <button
              className="amb-mobile-menu"
              onClick={() =>
                setSidebarOpen(!sidebarOpen)
              }
            >
              <FiMenu />
            </button>

            <div>

              <div className="amb-breadcrumb">
                AVIORA
                <span>/</span>
                Manage Booking
              </div>

              <h1>Booking Management</h1>

              <p>
                Manage, update and track all your customer travel bookings.
              </p>

            </div>

          </div>


          <div className="amb-header-actions">

            <div className="amb-notification">
              <FiBell />
              <span />
            </div>


            <div className="amb-header-admin">

              <div className="amb-header-avatar">
                A
              </div>

              <div>
                <strong>Administrator</strong>
                <small>Admin Panel</small>
              </div>

            </div>

          </div>

        </header>


        {/* ================================================= */}
        {/* STATISTICS */}
        {/* ================================================= */}

        <section className="amb-statistics">

          <div className="amb-stat-card">

            <div className="amb-stat-icon gold">
              <FiCalendar />
            </div>

            <div>
              <span>Total Bookings</span>

              <strong>
                {bookings.length}
              </strong>
            </div>

          </div>


          <div className="amb-stat-card">

            <div className="amb-stat-icon green">
              <FiUsers />
            </div>

            <div>
              <span>Confirmed</span>

              <strong>
                {
                  bookings.filter(
                    (b) =>
                      b.booking_status?.toLowerCase() ===
                      "confirmed"
                  ).length
                }
              </strong>
            </div>

          </div>


          <div className="amb-stat-card">

            <div className="amb-stat-icon yellow">
              <FiCalendar />
            </div>

            <div>
              <span>Pending</span>

              <strong>
                {
                  bookings.filter(
                    (b) =>
                      b.booking_status?.toLowerCase() ===
                      "pending"
                  ).length
                }
              </strong>
            </div>

          </div>


          <div className="amb-stat-card">

            <div className="amb-stat-icon red">
              <FiX />
            </div>

            <div>
              <span>Cancelled</span>

              <strong>
                {
                  bookings.filter(
                    (b) =>
                      b.booking_status?.toLowerCase() ===
                      "cancelled"
                  ).length
                }
              </strong>
            </div>

          </div>

        </section>


        {/* ================================================= */}
        {/* BOOKING CARD */}
        {/* ================================================= */}

        <section className="amb-booking-card">


          {/* TOP */}

          <div className="amb-card-top">

            <div>

              <h2>Booking History</h2>

              <p>
                View and manage all customer bookings.
              </p>

            </div>


            <button
              className="amb-add-btn"
              onClick={openAddModal}
            >
              <FiPlus />
              Add Booking
            </button>

          </div>


          {/* TOOLBAR */}

          <div className="amb-toolbar">

            <div className="amb-search">

              <FiSearch />

              <input
                type="text"
                placeholder="Search booking..."
                value={search}
                onChange={(e) =>
                  setSearch(e.target.value)
                }
              />

            </div>


            <button
              className="amb-refresh-btn"
              onClick={fetchBookings}
            >
              Refresh
            </button>

          </div>


          {/* TABLE */}

          <div className="amb-table-wrapper">

            <div className="amb-table">

              <div className="amb-table-head">

                <span>Booking</span>

                <span>Customer</span>

                <span>Package</span>
                <span>Destinations</span>


                <span>Travel Date</span>

                <span>People</span>

                <span>Amount</span>

                <span>Status</span>

                <span>Actions</span>

              </div>


              {loading ? (

                <div className="amb-empty">
                  Loading bookings...
                </div>

              ) : filteredBookings.length === 0 ? (

                <div className="amb-empty">
                  No bookings found.
                </div>

              ) : (

                filteredBookings.map((booking) => (

                  <div
                    className="amb-table-row"
                    key={booking.booking_id}
                  >

                    <div className="amb-booking-id">

                      <strong>
                        {booking.booking_number
                          ? `Booking #${booking.booking_number}`
                          : `Booking #${booking.booking_id}`}
                      </strong>

                      <small>
                        ID: {booking.booking_id}
                      </small>

                    </div>


                    <div className="amb-customer">

                      <div className="amb-customer-avatar">
                        {booking.full_name
                          ?.charAt(0)
                          ?.toUpperCase()}
                      </div>

                      <div>

                        <strong>
                          {booking.full_name}
                        </strong>

                        <small>
                          {booking.email}
                        </small>

                      </div>

                    </div>
                    {/* PACKAGE */}
                    <span>
                      {booking.package_name || "No Package"}
                    </span>


                    {/* DESTINATION */}
                    <span>
                      {booking.destination_name || "-"}
                    </span>


                    {/* TRAVEL DATE */}
                    <span>
                      {booking.travel_date
                        ? new Date(
                          booking.travel_date
                        ).toLocaleDateString()
                        : "-"}
                    </span>


                    <span>
                      {booking.number_of_people}
                    </span>


                    <strong className="amb-price">
                      ₹{booking.total_amount}
                    </strong>


                    <span
                      className={`amb-status ${getBookingStatusClass(
                        booking.booking_status
                      )}`}
                    >
                      {booking.booking_status}
                    </span>


                    <div className="amb-actions">
                      <button
                        className="amb-action-btn view"
                        onClick={() => openDetailsModal(booking)}
                        title="View Booking Details"
                      >
                        <FiEye />
                      </button>


                      <button
                        className="amb-action-btn edit"
                        onClick={() =>
                          openEditModal(booking)
                        }
                        title="Edit"
                      >
                        <FiEdit3 />
                      </button>


                      <button
                        className="amb-action-btn delete"
                        onClick={() =>
                          handleDelete(booking)
                        }
                        title="Delete"
                      >
                        <FiTrash2 />
                      </button>

                    </div>

                  </div>

                ))

              )}

            </div>

          </div>

        </section>


        {/* FOOTER */}

        <footer className="amb-footer">

          <span>
            © 2026 AVIORA Travels. All rights reserved.
          </span>

          <span>
            Booking Management System
          </span>

        </footer>

      </main>


      {/* ================================================= */}
      {/* ADD / EDIT MODAL */}
      {/* ================================================= */}

      {showModal && (

        <div className="amb-modal-overlay">

          <div className="amb-modal">


            {/* MODAL HEADER */}

            <div className="amb-modal-header">

              <div>

                <h2>
                  {editingBooking
                    ? "Update Booking"
                    : "Add New Booking"}
                </h2>

                <p>
                  Enter booking information below.
                </p>

              </div>


              <button
                onClick={() => setShowModal(false)}
              >
                <FiX />
              </button>

            </div>


            {/* FORM */}

            <form onSubmit={handleSubmit}>


              <div className="amb-form-grid">


                <div className="amb-form-group">

                  <label>
                    Customer Name
                  </label>

                  <input
                    type="text"
                    name="full_name"
                    value={formData.full_name}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="amb-form-group">

                  <label>
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="amb-form-group">

                  <label>
                    Phone Number
                  </label>

                  <input
                    type="text"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="amb-form-group">

                  <label>
                    Package
                  </label>

                  <select
                    name="package_id"
                    value={formData.package_id}
                    onChange={handleChange}
                    required
                  >

                    <option value="">
                      Select Package
                    </option>

                    {packages.map((pkg) => (

                      <option
                        key={pkg.package_id}
                        value={pkg.package_id}
                      >
                        {pkg.package_name}
                      </option>

                    ))}

                  </select>

                </div>


                <div className="amb-form-group">

                  <label>
                    Travel Date
                  </label>

                  <input
                    type="date"
                    name="travel_date"
                    value={formData.travel_date}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="amb-form-group">

                  <label>
                    Number of People
                  </label>

                  <input
                    type="number"
                    min="1"
                    name="number_of_people"
                    value={formData.number_of_people}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="amb-form-group">

                  <label>
                    Total Amount (₹)
                  </label>

                  <input
                    type="number"
                    min="0"
                    name="total_amount"
                    value={formData.total_amount}
                    onChange={handleChange}
                    required
                  />

                </div>


                <div className="amb-form-group">

                  <label>
                    Booking Status
                  </label>

                  <select
                    name="booking_status"
                    value={formData.booking_status}
                    onChange={handleChange}
                  >

                    <option value="Pending">
                      Pending
                    </option>

                    <option value="Confirmed">
                      Confirmed
                    </option>

                    <option value="Cancelled">
                      Cancelled
                    </option>

                  </select>

                </div>


                <div className="amb-form-group">

                  <label>
                    Payment Status
                  </label>

                  <select
                    name="payment_status"
                    value={formData.payment_status}
                    onChange={handleChange}
                  >

                    <option value="Pending">
                      Pending
                    </option>

                    <option value="Paid">
                      Paid
                    </option>

                    <option value="Failed">
                      Failed
                    </option>

                  </select>

                </div>


                <div className="amb-form-group amb-full-width">

                  <label>
                    Special Request
                  </label>

                  <textarea
                    name="special_request"
                    value={formData.special_request}
                    onChange={handleChange}
                    placeholder="Enter special request..."
                  />

                </div>

              </div>


              {/* BUTTONS */}

              <div className="amb-modal-buttons">

                <button
                  type="button"
                  className="amb-cancel-btn"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>


                <button
                  type="submit"
                  className="amb-save-btn"
                >
                  <FiSave />

                  {editingBooking
                    ? "Update Booking"
                    : "Save Booking"}

                </button>

              </div>

            </form>

          </div>

        </div>

      )}
      {/* ================================================= */}
      {/* BOOKING DETAILS MODAL */}
      {/* ================================================= */}

      {showDetailsModal && selectedBooking && (

        <div
          className="amb-modal-overlay"
          onClick={() => setShowDetailsModal(false)}
        >

          <div
            className="amb-modal amb-details-modal"
            onClick={(e) => e.stopPropagation()}
          >

            {/* MODAL HEADER */}

            <div className="amb-modal-header">

              <div>

                <h2>
                  Booking Details
                </h2>

                <p>
                  Complete information about this booking.
                </p>

              </div>

              <button
                onClick={() => setShowDetailsModal(false)}
              >
                <FiX />
              </button>

            </div>


            {/* BOOKING INFORMATION */}

            <div className="amb-details-content">

              {/* BOOKING ID */}

              <div className="amb-detail-section">

                <h3>
                  <FiCalendar />
                  Booking Information
                </h3>

                <div className="amb-details-grid">

                  <div className="amb-detail-item">
                    <span>Booking ID</span>
                    <strong>
                      #{selectedBooking.booking_id}
                    </strong>
                  </div>

                  <div className="amb-detail-item">
                    <span>Booking Date</span>
                    <strong>
                      {selectedBooking.created_at
                        ? new Date(
                          selectedBooking.created_at
                        ).toLocaleString()
                        : "-"}
                    </strong>
                  </div>

                  <div className="amb-detail-item">
                    <span>Travel Date</span>
                    <strong>
                      {selectedBooking.travel_date
                        ? new Date(
                          selectedBooking.travel_date
                        ).toLocaleDateString()
                        : "-"}
                    </strong>
                  </div>

                  <div className="amb-detail-item">
                    <span>Number of People</span>
                    <strong>
                      {selectedBooking.number_of_people || "-"}
                    </strong>
                  </div>

                </div>

              </div>


              {/* CUSTOMER INFORMATION */}

              <div className="amb-detail-section">

                <h3>
                  <FiUsers />
                  Customer Information
                </h3>

                <div className="amb-details-grid">

                  <div className="amb-detail-item">
                    <span>Full Name</span>
                    <strong>
                      {selectedBooking.full_name || "-"}
                    </strong>
                  </div>

                  <div className="amb-detail-item">
                    <span>Email</span>
                    <strong>
                      {selectedBooking.email || "-"}
                    </strong>
                  </div>

                  <div className="amb-detail-item">
                    <span>Phone</span>
                    <strong>
                      {selectedBooking.phone || "-"}
                    </strong>
                  </div>

                </div>

              </div>


              {/* TRAVEL INFORMATION */}

              <div className="amb-detail-section">

                <h3>
                  <FaPlane />
                  Travel Information
                </h3>

                <div className="amb-details-grid">

                  <div className="amb-detail-item">

                    <span>Destination</span>

                    <strong>
                      {selectedBooking.destination_name || "-"}
                    </strong>

                  </div>


                  <div className="amb-detail-item">

                    <span>City</span>

                    <strong>
                      {selectedBooking.city || "-"}
                    </strong>

                  </div>


                  <div className="amb-detail-item">

                    <span>Country</span>

                    <strong>
                      {selectedBooking.country || "-"}
                    </strong>

                  </div>


                  <div className="amb-detail-item">

                    <span>Package</span>

                    <strong>
                      {selectedBooking.package_name || "No Package"}
                    </strong>

                  </div>


                  {selectedBooking.package_code && (

                    <div className="amb-detail-item">

                      <span>Package Code</span>

                      <strong>
                        {selectedBooking.package_code}
                      </strong>

                    </div>

                  )}

                </div>

              </div>


              {/* PAYMENT INFORMATION */}

              <div className="amb-detail-section">

                <h3>
                  <FiCreditCard />
                  Payment Information
                </h3>

                <div className="amb-details-grid">

                  <div className="amb-detail-item">

                    <span>Total Amount</span>

                    <strong className="amb-detail-price">
                      ₹{Number(
                        selectedBooking.total_amount || 0
                      ).toLocaleString("en-IN")}
                    </strong>

                  </div>


                  <div className="amb-detail-item">

                    <span>Payment Status</span>

                    <strong
                      className={`amb-detail-status ${getBookingStatusClass(
                        selectedBooking.payment_status
                      )}`}
                    >
                      {selectedBooking.payment_status || "Pending"}
                    </strong>

                  </div>


                  <div className="amb-detail-item">

                    <span>Booking Status</span>

                    <strong
                      className={`amb-detail-status ${getBookingStatusClass(
                        selectedBooking.booking_status
                      )}`}
                    >
                      {selectedBooking.booking_status || "Pending"}
                    </strong>

                  </div>

                </div>

              </div>


              {/* SPECIAL REQUEST */}

              <div className="amb-detail-section">

                <h3>
                  <FiBox />
                  Special Request
                </h3>

                <div className="amb-special-request">

                  {selectedBooking.special_request
                    ? selectedBooking.special_request
                    : "No special request provided."}

                </div>

              </div>

            </div>


            {/* FOOTER BUTTON */}

            <div className="amb-modal-buttons">

              <button
                type="button"
                className="amb-cancel-btn"
                onClick={() => setShowDetailsModal(false)}
              >
                Close
              </button>

              <button
                type="button"
                className="amb-save-btn"
                onClick={() => {
                  setShowDetailsModal(false);
                  openEditModal(selectedBooking);
                }}
              >
                <FiEdit3 />
                Edit Booking
              </button>

            </div>

          </div>

        </div>

      )}

    </div>
  );
};

export default AdminManageBooking;