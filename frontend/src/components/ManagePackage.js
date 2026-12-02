import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
    FiHome,
    FiUsers,
    FiMapPin,
    FiPackage,
    FiCalendar,
    FiSettings,
    FiLogOut,
    FiSearch,
    FiPlus,
    FiEdit2,
    FiTrash2,
    FiEye,
    FiStar,
    FiCheckCircle,
    FiXCircle,
    FiChevronLeft,
    FiChevronRight,
    FiFilter,
    FiDollarSign,
    FiClock
} from "react-icons/fi";

import { FaPlane, FaChartLine } from "react-icons/fa";

import "./ManagePackage.css";
import AdminSidebar from "./AdminSidebar";

function ManagePackage() {

    const navigate = useNavigate();

    const [packages, setPackages] = useState([]);
    const [loading, setLoading] = useState(true);

    const [searchTerm, setSearchTerm] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("All");
    const [statusFilter, setStatusFilter] = useState("All");

    const [showForm, setShowForm] = useState(false);
    const [editingPackage, setEditingPackage] = useState(null);

    const [formData, setFormData] = useState({
        package_code: "",
        destination_id: "",
        package_name: "",
        category: "",
        duration_days: "",
        duration_nights: "",
        price: "",
        description: "",
        hotel_name: "",
        hotel_rating: "",
        room_type: "",
        hotel_image: "",
        hotel_facilities: "",
        activities: "",
        places_to_visit: "",
        famous_food: "",
        transportation: "",
        meals: "",
        itinerary: "",
        image1: "",
        image2: "",
        image3: "",
        image4: "",
        is_featured: 0,
        is_active: 1
    });

    const [destinations, setDestinations] = useState([]);

    /* =========================================================
       FETCH PACKAGES
    ========================================================= */

    const fetchPackages = async () => {

        try {

            setLoading(true);

            const response = await fetch(
                "http://localhost:5000/api/packages"
            );

            if (!response.ok) {
                throw new Error("Failed to fetch packages");
            }

            const data = await response.json();

            setPackages(data);

        } catch (error) {

            console.error("Error fetching packages:", error);

        } finally {

            setLoading(false);

        }

    };

    /* =========================================================
       FETCH DESTINATIONS
    ========================================================= */

    const fetchDestinations = async () => {

        try {

            const response = await fetch(
                "http://localhost:5000/api/destinations"
            );

            if (!response.ok) {
                throw new Error("Failed to fetch destinations");
            }

            const data = await response.json();

            setDestinations(data);

        } catch (error) {

            console.error(
                "Error fetching destinations:",
                error
            );

        }

    };

    useEffect(() => {

        fetchPackages();
        fetchDestinations();

    }, []);

    /* =========================================================
       FORM CHANGE
    ========================================================= */

    const handleInputChange = (e) => {

        const { name, value, type, checked } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]:
                type === "checkbox"
                    ? checked ? 1 : 0
                    : value
        }));

    };

    /* =========================================================
       RESET FORM
    ========================================================= */

    const resetForm = () => {

        setFormData({
            package_code: "",
            destination_id: "",
            package_name: "",
            category: "",
            duration_days: "",
            duration_nights: "",
            price: "",
            description: "",
            hotel_name: "",
            hotel_rating: "",
            room_type: "",
            hotel_image: "",
            hotel_facilities: "",
            activities: "",
            places_to_visit: "",
            famous_food: "",
            transportation: "",
            meals: "",
            itinerary: "",
            image1: "",
            image2: "",
            image3: "",
            image4: "",
            is_featured: 0,
            is_active: 1
        });

        setEditingPackage(null);

    };

    /* =========================================================
       OPEN ADD FORM
    ========================================================= */

    const openAddForm = () => {

        resetForm();

        setShowForm(true);

    };

    /* =========================================================
       OPEN EDIT FORM
    ========================================================= */

    const openEditForm = (packageItem) => {

        setEditingPackage(packageItem);

        setFormData({

            package_code: packageItem.package_code || "",
            destination_id: packageItem.destination_id || "",
            package_name: packageItem.package_name || "",
            category: packageItem.category || "",
            duration_days: packageItem.duration_days || "",
            duration_nights: packageItem.duration_nights || "",
            price: packageItem.price || "",
            description: packageItem.description || "",
            hotel_name: packageItem.hotel_name || "",
            hotel_rating: packageItem.hotel_rating || "",
            room_type: packageItem.room_type || "",
            hotel_image: packageItem.hotel_image || "",
            hotel_facilities: packageItem.hotel_facilities || "",
            activities: packageItem.activities || "",
            places_to_visit: packageItem.places_to_visit || "",
            famous_food: packageItem.famous_food || "",
            transportation: packageItem.transportation || "",
            meals: packageItem.meals || "",
            itinerary: packageItem.itinerary || "",
            image1: packageItem.image1 || "",
            image2: packageItem.image2 || "",
            image3: packageItem.image3 || "",
            image4: packageItem.image4 || "",
            is_featured: packageItem.is_featured || 0,
            is_active:
                packageItem.is_active === 0
                    ? 0
                    : 1

        });

        setShowForm(true);

    };

    /* =========================================================
       SAVE PACKAGE
    ========================================================= */

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const url = editingPackage
                ? `http://localhost:5000/api/packages/${editingPackage.package_id}`
                : "http://localhost:5000/api/packages";

            const method = editingPackage
                ? "PUT"
                : "POST";

            const response = await fetch(url, {

                method,

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(formData)

            });

            const result = await response.json();

            if (!response.ok) {

                throw new Error(
                    result.message ||
                    "Unable to save package"
                );

            }

            alert(
                editingPackage
                    ? "Package updated successfully!"
                    : "Package added successfully!"
            );

            setShowForm(false);

            resetForm();

            fetchPackages();

        } catch (error) {

            console.error(error);

            alert(error.message);

        }

    };

    /* =========================================================
       DELETE PACKAGE
    ========================================================= */

    const deletePackage = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this package?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            const response = await fetch(
                `http://localhost:5000/api/packages/${id}`,
                {
                    method: "DELETE"
                }
            );

            const result = await response.json();

            if (!response.ok) {
                throw new Error(
                    result.message ||
                    "Unable to delete package"
                );
            }

            alert("Package deleted successfully!");

            fetchPackages();

        } catch (error) {

            console.error(error);

            alert(error.message);

        }

    };

    /* =========================================================
       FILTER PACKAGES
    ========================================================= */

    const filteredPackages = packages.filter((item) => {

        const search = searchTerm.toLowerCase();

        const matchesSearch =
            (item.package_name || "")
                .toLowerCase()
                .includes(search) ||

            (item.package_code || "")
                .toLowerCase()
                .includes(search) ||

            (item.category || "")
                .toLowerCase()
                .includes(search);

        const matchesCategory =
            categoryFilter === "All" ||
            item.category === categoryFilter;

        const matchesStatus =
            statusFilter === "All" ||

            (statusFilter === "Active" &&
                Number(item.is_active) === 1) ||

            (statusFilter === "Inactive" &&
                Number(item.is_active) === 0);

        return (
            matchesSearch &&
            matchesCategory &&
            matchesStatus
        );

    });

    /* =========================================================
       CATEGORIES
    ========================================================= */

    const categories = [
        ...new Set(
            packages
                .map((item) => item.category)
                .filter(Boolean)
        )
    ];

    const getDestinationName = (destinationId) => {
        const destination = destinations.find(
            (item) =>
                Number(item.destination_id) === Number(destinationId)
        );

        return (
            destination?.name ||
            destination?.destination_name ||
            destination?.city ||
            "N/A"
        );
    };

    /* =========================================================
       FORMAT PRICE
    ========================================================= */

    const formatPrice = (price) => {

        return Number(price || 0).toLocaleString(
            "en-IN",
            {
                maximumFractionDigits: 0
            }
        );

    };

    /* =========================================================
       RENDER
    ========================================================= */

    return (

        <div className="avipkg-page">

            {/* =================================================
                SIDEBAR
            ================================================= */}
            <AdminSidebar />
            {/* =================================================
                MAIN AREA
            ================================================= */}

            <main className="avipkg-main">

                {/* =================================================
                    HEADER
                ================================================= */}

                <header className="avipkg-header">

                    <div>

                        <p className="avipkg-breadcrumb">
                            AVIORA
                            <span>/</span>
                            Manage Packages
                        </p>

                        <h1>
                            Manage Packages
                        </h1>

                        <p className="avipkg-header-description">
                            Create, update and manage all travel packages offered by AVIORA.
                        </p>

                    </div>


                    <div className="avipkg-header-admin">

                        <div className="avipkg-header-avatar">
                            A
                        </div>

                        <div>

                            <strong>Admin</strong>

                            <small>
                                Administrator
                            </small>

                        </div>

                    </div>

                </header>


                {/* =================================================
                    TOP STATISTICS
                ================================================= */}

                <section className="avipkg-stat-row">

                    <div className="avipkg-stat-card">

                        <div className="avipkg-stat-icon">
                            <FiPackage />
                        </div>

                        <div>

                            <span>Total Packages</span>

                            <strong>
                                {packages.length}
                            </strong>

                        </div>

                    </div>


                    <div className="avipkg-stat-card">

                        <div className="avipkg-stat-icon">
                            <FiCheckCircle />
                        </div>

                        <div>

                            <span>Active Packages</span>

                            <strong>
                                {
                                    packages.filter(
                                        item =>
                                            Number(item.is_active) === 1
                                    ).length
                                }
                            </strong>

                        </div>

                    </div>


                    <div className="avipkg-stat-card">

                        <div className="avipkg-stat-icon">
                            <FiStar />
                        </div>

                        <div>

                            <span>Featured Packages</span>

                            <strong>
                                {
                                    packages.filter(
                                        item =>
                                            Number(item.is_featured) === 1
                                    ).length
                                }
                            </strong>

                        </div>

                    </div>


                    <div className="avipkg-stat-card">

                        <div className="avipkg-stat-icon">
                            <FiClock />
                        </div>

                        <div>

                            <span>Categories</span>

                            <strong>
                                {categories.length}
                            </strong>

                        </div>

                    </div>

                </section>


                {/* =================================================
                    PACKAGE MANAGEMENT CARD
                ================================================= */}

                <section className="avipkg-management-card">

                    {/* TOOLBAR */}

                    <div className="avipkg-toolbar">

                        <div>

                            <h2>
                                All Packages
                            </h2>

                            <p>
                                Manage your available travel packages
                            </p>

                        </div>


                        <button
                            className="avipkg-add-button"
                            onClick={openAddForm}
                        >

                            <FiPlus />

                            <span>
                                Add New Package
                            </span>

                        </button>

                    </div>


                    {/* FILTERS */}

                    <div className="avipkg-filter-area">

                        <div className="avipkg-search-box">

                            <FiSearch />

                            <input
                                type="text"
                                placeholder="Search packages..."
                                value={searchTerm}
                                onChange={(e) =>
                                    setSearchTerm(
                                        e.target.value
                                    )
                                }
                            />

                        </div>


                        <div className="avipkg-filter-box">

                            <FiFilter />

                            <select
                                value={categoryFilter}
                                onChange={(e) =>
                                    setCategoryFilter(
                                        e.target.value
                                    )
                                }
                            >

                                <option value="All">
                                    All Categories
                                </option>

                                {categories.map(
                                    (category) => (

                                        <option
                                            key={category}
                                            value={category}
                                        >
                                            {category}
                                        </option>

                                    )
                                )}

                            </select>

                        </div>


                        <div className="avipkg-filter-box">

                            <select
                                value={statusFilter}
                                onChange={(e) =>
                                    setStatusFilter(
                                        e.target.value
                                    )
                                }
                            >

                                <option value="All">
                                    All Status
                                </option>

                                <option value="Active">
                                    Active
                                </option>

                                <option value="Inactive">
                                    Inactive
                                </option>

                            </select>

                        </div>

                    </div>


                    {/* TABLE */}

                    <div className="avipkg-table-wrapper">

                        <table className="avipkg-table">

                            <thead>

                                <tr>

                                    <th>Package</th>

                                    <th>Destination</th>

                                    <th>Category</th>

                                    <th>Duration</th>

                                    <th>Price</th>

                                    <th>Status</th>

                                    <th>Featured</th>

                                    <th>Actions</th>

                                </tr>

                            </thead>


                            <tbody>

                                {loading ? (

                                    <tr>

                                        <td
                                            colSpan="8"
                                            className="avipkg-empty"
                                        >
                                            Loading packages...
                                        </td>

                                    </tr>

                                ) : filteredPackages.length === 0 ? (

                                    <tr>

                                        <td
                                            colSpan="8"
                                            className="avipkg-empty"
                                        >

                                            <FiPackage />

                                            <strong>
                                                No packages found
                                            </strong>

                                            <span>
                                                Try changing your search or filters.
                                            </span>

                                        </td>

                                    </tr>

                                ) : (

                                    filteredPackages.map(
                                        (item) => (

                                            <tr
                                                key={
                                                    item.package_id
                                                }
                                            >

                                                {/* PACKAGE */}

                                                <td>

                                                    <div className="avipkg-package-cell">
                                                        <div className="avipkg-package-image">
                                                            {item.image1 ? (
                                                                <img
                                                                    src={item.image1}
                                                                    alt={item.package_name || "Package"}
                                                                    onError={(e) => {
                                                                        console.error(
                                                                            "PACKAGE IMAGE FAILED:",
                                                                            item.package_name,
                                                                            item.image1
                                                                        );

                                                                        e.currentTarget.style.display = "none";
                                                                    }}
                                                                />
                                                            ) : (
                                                                <FiPackage />
                                                            )}
                                                        </div>
                                                        <div>

                                                            <strong>
                                                                {
                                                                    item.package_name
                                                                }
                                                            </strong>

                                                            <span>
                                                                {
                                                                    item.package_code
                                                                }
                                                            </span>

                                                        </div>

                                                    </div>

                                                </td>


                                                {/* DESTINATION */}

                                                <td>

                                                    <span className="avimgrpkg-destination-name">
                                                        {getDestinationName(item.destination_id)}
                                                    </span>
                                                </td>


                                                {/* CATEGORY */}

                                                <td>

                                                    <span className="avipkg-category-badge">

                                                        {
                                                            item.category ||
                                                            "General"
                                                        }

                                                    </span>

                                                </td>


                                                {/* DURATION */}

                                                <td>

                                                    <div className="avipkg-duration">

                                                        <FiClock />

                                                        <span>

                                                            {
                                                                item.duration_days
                                                            }
                                                            D /

                                                            {
                                                                item.duration_nights
                                                            }
                                                            N

                                                        </span>

                                                    </div>

                                                </td>


                                                {/* PRICE */}

                                                <td>

                                                    <strong className="avipkg-price">

                                                        ₹
                                                        {
                                                            formatPrice(
                                                                item.price
                                                            )
                                                        }

                                                    </strong>

                                                </td>


                                                {/* STATUS */}

                                                <td>

                                                    {Number(
                                                        item.is_active
                                                    ) === 1 ? (

                                                        <span className="avipkg-status-active">

                                                            <FiCheckCircle />

                                                            Active

                                                        </span>

                                                    ) : (

                                                        <span className="avipkg-status-inactive">

                                                            <FiXCircle />

                                                            Inactive

                                                        </span>

                                                    )}

                                                </td>


                                                {/* FEATURED */}

                                                <td>

                                                    {Number(
                                                        item.is_featured
                                                    ) === 1 ? (

                                                        <span className="avipkg-featured">

                                                            <FiStar />

                                                            Featured

                                                        </span>

                                                    ) : (

                                                        <span className="avipkg-not-featured">
                                                            —
                                                        </span>

                                                    )}

                                                </td>


                                                {/* ACTIONS */}

                                                <td>

                                                    <div className="avipkg-actions">
                                                        <button
                                                            className="avipkg-action-view"
                                                            title="View"
                                                            onClick={() =>
                                                                navigate(
                                                                    `/admin/package-details/${item.package_code}`
                                                                )
                                                            }
                                                        >
                                                            <FiEye />
                                                        </button>

                                                        <button
                                                            className="avipkg-action-edit"
                                                            title="Edit"
                                                            onClick={() =>
                                                                openEditForm(
                                                                    item
                                                                )
                                                            }
                                                        >

                                                            <FiEdit2 />

                                                        </button>


                                                        <button
                                                            className="avipkg-action-delete"
                                                            title="Delete"
                                                            onClick={() =>
                                                                deletePackage(
                                                                    item.package_id
                                                                )
                                                            }
                                                        >

                                                            <FiTrash2 />

                                                        </button>

                                                    </div>

                                                </td>

                                            </tr>

                                        )
                                    )

                                )}

                            </tbody>

                        </table>

                    </div>


                    {/* TABLE FOOTER */}

                    <div className="avipkg-table-footer">

                        <span>

                            Showing{" "}
                            <strong>
                                {filteredPackages.length}
                            </strong>{" "}
                            of{" "}
                            <strong>
                                {packages.length}
                            </strong>{" "}
                            packages

                        </span>


                        <div className="avipkg-pagination">

                            <button>
                                <FiChevronLeft />
                            </button>

                            <button className="avipkg-page-active">
                                1
                            </button>

                            <button>
                                <FiChevronRight />
                            </button>

                        </div>

                    </div>

                </section>


                {/* =================================================
                    ADD / EDIT FORM
                ================================================= */}

                {showForm && (

                    <div className="avipkg-form-overlay">

                        <div className="avipkg-form-container">

                            <div className="avipkg-form-header">

                                <div>

                                    <p>
                                        AVIORA PACKAGE MANAGEMENT
                                    </p>

                                    <h2>
                                        {
                                            editingPackage
                                                ? "Edit Package"
                                                : "Add New Package"
                                        }
                                    </h2>

                                </div>


                                <button
                                    className="avipkg-form-close"
                                    onClick={() => {
                                        setShowForm(false);
                                        resetForm();
                                    }}
                                >
                                    ×
                                </button>

                            </div>


                            <form
                                onSubmit={handleSubmit}
                                className="avipkg-form"
                            >

                                {/* BASIC INFORMATION */}

                                <div className="avipkg-form-section">

                                    <div className="avipkg-form-section-title">

                                        <FiPackage />

                                        <div>

                                            <h3>
                                                Basic Package Information
                                            </h3>

                                            <p>
                                                Main information about the travel package.
                                            </p>

                                        </div>

                                    </div>


                                    <div className="avipkg-form-grid">

                                        <div className="avipkg-field">

                                            <label>
                                                Package Code *
                                            </label>

                                            <input
                                                name="package_code"
                                                value={
                                                    formData.package_code
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                required
                                                placeholder="goa-beach-escape"
                                            />
                                            <p>Used In Package URL</p>
                                        </div>


                                        <div className="avipkg-field">

                                            <label>
                                                Destination *
                                            </label>

                                            <select
                                                name="destination_id"
                                                value={
                                                    formData.destination_id
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                required
                                            >

                                                <option value="">
                                                    Select Destination
                                                </option>

                                                {destinations.map(
                                                    (destination) => (

                                                        <option
                                                            key={
                                                                destination.destination_id
                                                            }
                                                            value={
                                                                destination.destination_id
                                                            }
                                                        >

                                                            {
                                                                destination.destination_name ||
                                                                destination.name ||
                                                                destination.city
                                                            }

                                                        </option>

                                                    )
                                                )}

                                            </select>

                                        </div>


                                        <div className="avipkg-field avipkg-field-full">

                                            <label>
                                                Package Name *
                                            </label>

                                            <input
                                                name="package_name"
                                                value={
                                                    formData.package_name
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                required
                                                placeholder="Goa Beach Escape"
                                            />

                                        </div>


                                        <div className="avipkg-field">

                                            <label>
                                                Category *
                                            </label>

                                            <input
                                                name="category"
                                                value={
                                                    formData.category
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                required
                                                placeholder="Beach"
                                            />

                                        </div>


                                        <div className="avipkg-field">

                                            <label>
                                                Price (₹) *
                                            </label>

                                            <input
                                                type="number"
                                                name="price"
                                                value={
                                                    formData.price
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                required
                                                min="0"
                                                placeholder="18999"
                                            />

                                        </div>


                                        <div className="avipkg-field">

                                            <label>
                                                Duration Days *
                                            </label>

                                            <input
                                                type="number"
                                                name="duration_days"
                                                value={
                                                    formData.duration_days
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                required
                                                min="1"
                                            />

                                        </div>


                                        <div className="avipkg-field">

                                            <label>
                                                Duration Nights *
                                            </label>

                                            <input
                                                type="number"
                                                name="duration_nights"
                                                value={
                                                    formData.duration_nights
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                required
                                                min="0"
                                            />

                                        </div>


                                        <div className="avipkg-field avipkg-field-full">

                                            <label>
                                                Description
                                            </label>

                                            <textarea
                                                name="description"
                                                value={
                                                    formData.description
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                rows="4"
                                                placeholder="Describe this travel package..."
                                            />

                                        </div>

                                    </div>

                                </div>


                                {/* HOTEL */}

                                <div className="avipkg-form-section">

                                    <div className="avipkg-form-section-title">

                                        <FiHome />

                                        <div>

                                            <h3>
                                                Hotel Information
                                            </h3>

                                            <p>
                                                Accommodation details for the package.
                                            </p>

                                        </div>

                                    </div>


                                    <div className="avipkg-form-grid">

                                        <div className="avipkg-field">

                                            <label>
                                                Hotel Name
                                            </label>

                                            <input
                                                name="hotel_name"
                                                value={
                                                    formData.hotel_name
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                placeholder="Sea View Beach Resort"
                                            />

                                        </div>


                                        <div className="avipkg-field">

                                            <label>
                                                Hotel Rating
                                            </label>

                                            <input
                                                type="number"
                                                name="hotel_rating"
                                                value={
                                                    formData.hotel_rating
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                min="0"
                                                max="5"
                                                step="0.1"
                                                placeholder="4.0"
                                            />

                                        </div>


                                        <div className="avipkg-field">

                                            <label>
                                                Room Type
                                            </label>

                                            <input
                                                name="room_type"
                                                value={
                                                    formData.room_type
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                placeholder="Deluxe Sea View"
                                            />

                                        </div>
                                        <div className="avipkg-field">

                                            <label>
                                                Hotel Image
                                            </label>

                                            <input
                                                name="hotel_image"
                                                value={
                                                    formData.hotel_image
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                placeholder="hotel-goa.jpeg"
                                            />

                                        </div>

                                        <div className="avipkg-field avipkg-field-full">

                                            <label>
                                                Hotel Facilities
                                            </label>

                                            <textarea
                                                name="hotel_facilities"
                                                value={
                                                    formData.hotel_facilities
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                rows="3"
                                                placeholder="WiFi, Swimming Pool, Restaurant..."
                                            />

                                        </div>

                                    </div>

                                </div>


                                {/* EXPERIENCE */}

                                <div className="avipkg-form-section">

                                    <div className="avipkg-form-section-title">

                                        <FiMapPin />

                                        <div>

                                            <h3>
                                                Travel Experience
                                            </h3>

                                            <p>
                                                Activities, food, places and transportation.
                                            </p>

                                        </div>

                                    </div>


                                    <div className="avipkg-form-grid">

                                        <div className="avipkg-field">

                                            <label>
                                                Activities
                                            </label>

                                            <textarea
                                                name="activities"
                                                value={
                                                    formData.activities
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                rows="4"
                                                placeholder="Beach activities, sightseeing..."
                                            />

                                        </div>


                                        <div className="avipkg-field">

                                            <label>
                                                Places to Visit
                                            </label>

                                            <textarea
                                                name="places_to_visit"
                                                value={
                                                    formData.places_to_visit
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                rows="4"
                                                placeholder="Baga Beach, Fort Aguada..."
                                            />

                                        </div>


                                        <div className="avipkg-field">

                                            <label>
                                                Famous Food
                                            </label>

                                            <textarea
                                                name="famous_food"
                                                value={
                                                    formData.famous_food
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                rows="4"
                                                placeholder="Local food recommendations..."
                                            />

                                        </div>


                                        <div className="avipkg-field">

                                            <label>
                                                Transportation
                                            </label>

                                            <textarea
                                                name="transportation"
                                                value={
                                                    formData.transportation
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                rows="4"
                                                placeholder="Airport pickup, private cab..."
                                            />

                                        </div>


                                        <div className="avipkg-field">

                                            <label>
                                                Meals
                                            </label>

                                            <textarea
                                                name="meals"
                                                value={
                                                    formData.meals
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                rows="4"
                                                placeholder="Breakfast, lunch..."
                                            />

                                        </div>


                                        <div className="avipkg-field">

                                            <label>
                                                Itinerary
                                            </label>

                                            <textarea
                                                name="itinerary"
                                                value={
                                                    formData.itinerary
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                rows="4"
                                                placeholder="Day 1: Arrival..."
                                            />

                                        </div>

                                    </div>

                                </div>


                                {/* IMAGES */}

                                <div className="avipkg-form-section">

                                    <div className="avipkg-form-section-title">

                                        <FiEye />

                                        <div>

                                            <h3>
                                                Package Images
                                            </h3>

                                            <p>
                                                Enter image filenames stored inside package_image.
                                            </p>

                                        </div>

                                    </div>


                                    <div className="avipkg-form-grid">

                                        <div className="avipkg-field">

                                            <label>
                                                Image 1
                                            </label>

                                            <input
                                                name="image1"
                                                value={
                                                    formData.image1
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                placeholder="goa1.jpeg"
                                            />

                                        </div>


                                        <div className="avipkg-field">

                                            <label>
                                                Image 2
                                            </label>

                                            <input
                                                name="image2"
                                                value={
                                                    formData.image2
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                placeholder="goa2.jpeg"
                                            />

                                        </div>


                                        <div className="avipkg-field">

                                            <label>
                                                Image 3
                                            </label>

                                            <input
                                                name="image3"
                                                value={
                                                    formData.image3
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                placeholder="goa3.jpeg"
                                            />

                                        </div>


                                        <div className="avipkg-field">

                                            <label>
                                                Image 4
                                            </label>

                                            <input
                                                name="image4"
                                                value={
                                                    formData.image4
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                                placeholder="goa4.jpeg"
                                            />

                                        </div>

                                    </div>

                                </div>


                                {/* SETTINGS */}

                                <div className="avipkg-form-section">

                                    <div className="avipkg-form-section-title">

                                        <FiSettings />

                                        <div>

                                            <h3>
                                                Package Settings
                                            </h3>

                                            <p>
                                                Control package visibility and featured status.
                                            </p>

                                        </div>

                                    </div>


                                    <div className="avipkg-settings-row">

                                        <label className="avipkg-switch-label">

                                            <input
                                                type="checkbox"
                                                name="is_featured"
                                                checked={
                                                    Number(
                                                        formData.is_featured
                                                    ) === 1
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                            />

                                            <span className="avipkg-switch"></span>

                                            <div>

                                                <strong>
                                                    Featured Package
                                                </strong>

                                                <small>
                                                    Show this package as featured.
                                                </small>

                                            </div>

                                        </label>


                                        <label className="avipkg-switch-label">

                                            <input
                                                type="checkbox"
                                                name="is_active"
                                                checked={
                                                    Number(
                                                        formData.is_active
                                                    ) === 1
                                                }
                                                onChange={
                                                    handleInputChange
                                                }
                                            />

                                            <span className="avipkg-switch"></span>

                                            <div>

                                                <strong>
                                                    Active Package
                                                </strong>

                                                <small>
                                                    Make this package available to users.
                                                </small>

                                            </div>

                                        </label>

                                    </div>

                                </div>


                                {/* FORM ACTIONS */}

                                <div className="avipkg-form-actions">

                                    <button
                                        type="button"
                                        className="avipkg-cancel-button"
                                        onClick={() => {
                                            setShowForm(false);
                                            resetForm();
                                        }}
                                    >
                                        Cancel
                                    </button>


                                    <button
                                        type="submit"
                                        className="avipkg-save-button"
                                    >

                                        <FiCheckCircle />

                                        {
                                            editingPackage
                                                ? "Update Package"
                                                : "Save Package"
                                        }

                                    </button>

                                </div>

                            </form>

                        </div>

                    </div>

                )}

            </main>

        </div>

    );

}

export default ManagePackage;