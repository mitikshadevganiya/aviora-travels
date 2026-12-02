import React, { useEffect, useMemo, useState } from "react";

import {
    FiPlus,
    FiSearch,
    FiEdit2,
    FiTrash2,
    FiMapPin,
    FiGlobe,
    FiDollarSign,
    FiCalendar,
    FiImage,
    FiX,
    FiCheck,
    FiRefreshCw,
    FiEye,
    FiChevronDown,
    FiChevronUp,
    FiSave,
    FiNavigation,
    FiLayers,
    FiMenu
} from "react-icons/fi";

import "./ManageDestination.css";
import AdminSidebar from "./AdminSidebar";


/* =========================================================
   API
========================================================= */

const ADMIN_API_URL =
    "http://localhost:5000/api/admin/destinations";


/* =========================================================
   EMPTY FORM
========================================================= */

const emptyForm = {
    slug: "",
    name: "",
    city: "",
    country: "",
    type: "",
    description: "",
    best_time: "",
    starting_price: "",
    transportation: "",
    places_to_visit: "",

    image1: "",
    image2: "",
    image3: "",
    image4: "",
    image5: "",
    image6: "",

    is_active: 1,
};


/* =========================================================
   HELPERS
========================================================= */

const parseList = (value) => {

    if (!value) {
        return [];
    }

    if (Array.isArray(value)) {
        return value;
    }

    try {

        const parsed =
            JSON.parse(value);

        if (Array.isArray(parsed)) {
            return parsed;
        }

    } catch (error) {
        // Not JSON
    }

    return String(value)
        .split(/[,|;]/)
        .map(
            (item) =>
                item.trim()
        )
        .filter(Boolean);
};


const listToText = (value) => {

    if (!value) {
        return "";
    }

    if (Array.isArray(value)) {
        return value.join(", ");
    }

    return String(value);

};


const formatPrice = (price) => {

    if (
        price === null ||
        price === undefined ||
        price === ""
    ) {
        return "On Request";
    }

    const number =
        Number(
            String(price)
                .replace(/,/g, "")
        );

    if (!Number.isFinite(number)) {
        return "On Request";
    }

    return `₹${number.toLocaleString("en-IN")}`;

};


/* =========================================================
   IMAGE URL
========================================================= */

const getImageUrl = (image) => {

    if (!image) {
        return "";
    }

    const value =
        String(image).trim();

    if (!value) {
        return "";
    }

    if (
        value.startsWith("http://") ||
        value.startsWith("https://")
    ) {
        return value;
    }

    if (value.startsWith("/")) {
        return `http://localhost:5000${value}`;
    }

    return `http://localhost:5000/explore_img/${value}`;

};


/* =========================================================
   COMPONENT
========================================================= */

function ManageDestination() {

    const [destinations, setDestinations] =
        useState([]);

    const [loading, setLoading] =
        useState(true);

    const [saving, setSaving] =
        useState(false);

    const [search, setSearch] =
        useState("");

    const [statusFilter, setStatusFilter] =
        useState("all");

    const [showForm, setShowForm] =
        useState(false);

    const [editingId, setEditingId] =
        useState(null);

    const [formMode, setFormMode] =
        useState("add");

    const [expandedId, setExpandedId] =
        useState(null);

    const [form, setForm] =
        useState(emptyForm);

    const [message, setMessage] =
        useState("");

    const [error, setError] =
        useState("");

    const [sidebarOpen, setSidebarOpen] =
        useState(false);


    /* =====================================================
       FETCH ADMIN DESTINATIONS
    ===================================================== */

    const fetchDestinations = async () => {

        try {

            setLoading(true);
            setError("");

            const response =
                await fetch(
                    ADMIN_API_URL
                );

            if (!response.ok) {

                throw new Error(
                    "Unable to fetch destinations"
                );

            }

            const data =
                await response.json();

            setDestinations(
                Array.isArray(data)
                    ? data
                    : []
            );

        } catch (err) {

            console.error(
                "Fetch destinations error:",
                err
            );

            setError(
                "Unable to load destinations. Make sure the backend is running on port 5000."
            );

        } finally {

            setLoading(false);

        }

    };


    useEffect(() => {

        fetchDestinations();

    }, []);


    /* =====================================================
       AUTO HIDE SUCCESS MESSAGE
    ===================================================== */

    useEffect(() => {

        if (!message) {
            return;
        }

        const timer =
            setTimeout(
                () => {
                    setMessage("");
                },
                3500
            );

        return () =>
            clearTimeout(timer);

    }, [message]);


    /* =====================================================
       FORM CHANGE
    ===================================================== */

    const handleChange = (event) => {

        const {
            name,
            value
        } = event.target;

        setForm(
            (prev) => ({
                ...prev,
                [name]: value
            })
        );

    };


    /* =====================================================
       OPEN ADD FORM
    ===================================================== */

    const openAddForm = () => {

        console.log(
            "================================="
        );

        console.log(
            "OPEN ADD DESTINATION"
        );

        console.log(
            "MODE = ADD"
        );

        console.log(
            "================================="
        );


        setFormMode("add");

        setEditingId(null);

        setForm({
            ...emptyForm
        });

        setError("");
        setMessage("");

        setShowForm(true);


        setTimeout(() => {

            document
                .querySelector(
                    ".manage-form-section"
                )
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

        }, 100);

    };


    /* =====================================================
       OPEN EDIT FORM
    ===================================================== */

    const openEditForm = (destination) => {

        console.log(
            "================================="
        );

        console.log(
            "OPEN EDIT DESTINATION"
        );

        console.log(
            "MODE = EDIT"
        );

        console.log(
            "ID =",
            destination.destination_id
        );

        console.log(
            "================================="
        );


        setFormMode("edit");

        setEditingId(
            destination.destination_id
        );


        setForm({

            slug:
                destination.slug ||
                "",

            name:
                destination.name ||
                "",

            city:
                destination.city ||
                "",

            country:
                destination.country ||
                "",

            type:
                listToText(
                    destination.type
                ),

            description:
                destination.description ||
                "",

            best_time:
                destination.best_time ||
                destination.bestTime ||
                "",

            starting_price:
                destination.starting_price ||
                "",

            transportation:
                listToText(
                    destination.transportation
                ),

            places_to_visit:
                listToText(
                    destination.places_to_visit ||
                    destination.placesToVisit
                ),

            image1:
                destination.image1 ||
                "",

            image2:
                destination.image2 ||
                "",

            image3:
                destination.image3 ||
                "",

            image4:
                destination.image4 ||
                "",

            image5:
                destination.image5 ||
                "",

            image6:
                destination.image6 ||
                "",

            is_active:
                destination.is_active !==
                undefined
                    ? destination.is_active
                    : 1

        });


        setError("");
        setMessage("");

        setShowForm(true);


        setTimeout(() => {

            document
                .querySelector(
                    ".manage-form-section"
                )
                ?.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

        }, 100);

    };


    /* =====================================================
       CLOSE FORM
    ===================================================== */

    const closeForm = () => {

        if (saving) {
            return;
        }

        setShowForm(false);

        setEditingId(null);

        setFormMode("add");

        setForm({
            ...emptyForm
        });

    };


    /* =====================================================
       VALIDATE FORM
    ===================================================== */

    const validateForm = () => {

        if (!form.name.trim()) {

            setError(
                "Destination name is required."
            );

            return false;

        }

        if (!form.country.trim()) {

            setError(
                "Country is required."
            );

            return false;

        }

        if (!form.slug.trim()) {

            setError(
                "Slug is required."
            );

            return false;

        }

        return true;

    };


    /* =====================================================
       SAVE DESTINATION
    ===================================================== */

    const handleSubmit = async (event) => {

        event.preventDefault();

        if (!validateForm()) {
            return;
        }


        try {

            setSaving(true);

            setError("");
            setMessage("");


            const payload = {

                slug:
                    form.slug.trim(),

                name:
                    form.name.trim(),

                city:
                    form.city.trim(),

                country:
                    form.country.trim(),

                type:
                    form.type.trim(),

                description:
                    form.description.trim(),

                best_time:
                    form.best_time.trim(),

                starting_price:
                    form.starting_price
                        ? Number(
                            form.starting_price
                        )
                        : null,

                transportation:
                    form.transportation.trim(),

                places_to_visit:
                    form.places_to_visit.trim(),

                image1:
                    form.image1.trim(),

                image2:
                    form.image2.trim(),

                image3:
                    form.image3.trim(),

                image4:
                    form.image4.trim(),

                image5:
                    form.image5.trim(),

                image6:
                    form.image6.trim(),

                is_active:
                    Number(
                        form.is_active
                    )

            };


            let response;


            /* =================================================
               EDIT
            ================================================= */

            if (
                formMode === "edit" &&
                editingId !== null
            ) {

                console.log(
                    "PUT /api/admin/destinations/",
                    editingId
                );


                response =
                    await fetch(
                        `${ADMIN_API_URL}/${editingId}`,
                        {
                            method: "PUT",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(
                                    payload
                                )
                        }
                    );

            }


            /* =================================================
               ADD
            ================================================= */

            else {

                console.log(
                    "POST /api/admin/destinations"
                );

                console.log(
                    "ADDING NEW DESTINATION"
                );


                response =
                    await fetch(
                        ADMIN_API_URL,
                        {
                            method: "POST",

                            headers: {
                                "Content-Type":
                                    "application/json"
                            },

                            body:
                                JSON.stringify(
                                    payload
                                )
                        }
                    );

            }


            const data =
                await response.json();


            console.log(
                "SERVER RESPONSE:",
                data
            );


            if (!response.ok) {

                throw new Error(
                    data.message ||
                    data.error ||
                    "Failed to save destination"
                );

            }


            if (
                formMode === "edit"
            ) {

                setMessage(
                    "Destination updated successfully."
                );

            } else {

                setMessage(
                    "Destination added successfully."
                );

            }


            setShowForm(false);

            setEditingId(null);

            setFormMode("add");

            setForm({
                ...emptyForm
            });


            await fetchDestinations();


        } catch (err) {

            console.error(
                "SAVE DESTINATION ERROR:",
                err
            );

            setError(
                err.message ||
                "Failed to save destination."
            );

        } finally {

            setSaving(false);

        }

    };


    /* =====================================================
       DELETE
    ===================================================== */

    const handleDelete = async (
        id,
        name
    ) => {

        const confirmed =
            window.confirm(
                `Are you sure you want to delete "${name}"?\n\nThis action cannot be undone.`
            );

        if (!confirmed) {
            return;
        }


        try {

            setError("");
            setMessage("");


            const response =
                await fetch(
                    `${ADMIN_API_URL}/${id}`,
                    {
                        method: "DELETE"
                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.message ||
                    "Failed to delete destination"
                );

            }


            setMessage(
                "Destination deleted successfully."
            );


            setDestinations(
                (prev) =>
                    prev.filter(
                        (destination) =>
                            destination.destination_id !==
                            id
                    )
            );


            if (
                expandedId === id
            ) {

                setExpandedId(null);

            }


        } catch (err) {

            console.error(
                "Delete destination error:",
                err
            );

            setError(
                err.message ||
                "Failed to delete destination."
            );

        }

    };


    /* =====================================================
       FILTER
    ===================================================== */

    const filteredDestinations =
        useMemo(() => {

            const query =
                search
                    .trim()
                    .toLowerCase();


            return destinations.filter(
                (destination) => {

                    const searchableText = [

                        destination.name,

                        destination.city,

                        destination.country,

                        destination.slug,

                        listToText(
                            destination.type
                        )

                    ]
                        .filter(Boolean)
                        .join(" ")
                        .toLowerCase();


                    const matchesSearch =
                        !query ||
                        searchableText.includes(
                            query
                        );


                    const active =
                        Number(
                            destination.is_active
                        ) === 1;


                    const matchesStatus =
                        statusFilter === "all" ||

                        (
                            statusFilter ===
                            "active" &&
                            active
                        ) ||

                        (
                            statusFilter ===
                            "inactive" &&
                            !active
                        );


                    return (
                        matchesSearch &&
                        matchesStatus
                    );

                }
            );

        }, [
            destinations,
            search,
            statusFilter
        ]);


    /* =====================================================
       STATISTICS
    ===================================================== */

    const totalDestinations =
        destinations.length;

    const activeDestinations =
        destinations.filter(
            (item) =>
                Number(
                    item.is_active
                ) === 1
        ).length;

    const inactiveDestinations =
        totalDestinations -
        activeDestinations;

    const destinationsWithImages =
        destinations.filter(
            (item) =>
                item.image1 ||
                item.image2 ||
                item.image3 ||
                item.image4 ||
                item.image5 ||
                item.image6
        ).length;


    /* =====================================================
       LOADING
    ===================================================== */

    if (loading) {

        return (

            <div className="manage-dashboard-page">
                <AdminSidebar/>
                <main className="manage-dashboard-main">

                    <div className="manage-loading">

                        <div className="manage-spinner"></div>

                        <h2>
                            Loading destinations
                        </h2>

                        <p>
                            Preparing your destination
                            management panel...
                        </p>

                    </div>

                </main>

            </div>

        );

    }


    /* =====================================================
       PAGE
    ===================================================== */

    return (

        <div className="manage-dashboard-page">


            {/* =====================================================
                SIDEBAR
            ===================================================== */}
            <AdminSidebar/>


            {/* =====================================================
                MAIN
            ===================================================== */}

            <main className="manage-dashboard-main">


                {/* =================================================
                    TOP BAR
                ================================================= */}

                <div className="manage-topbar">

                    <button
                        className="mobile-menu-button"
                        onClick={() =>
                            setSidebarOpen(true)
                        }
                    >
                        <FiMenu />
                    </button>


                    <div className="manage-breadcrumb">

                        <span>
                            Admin
                        </span>

                        <b>/</b>

                        <strong>
                            Destinations
                        </strong>

                    </div>


                    <div className="topbar-right">

                        <span className="topbar-date">
                            AVIORA TRAVELS
                        </span>

                        <div className="topbar-avatar">
                            A
                        </div>

                    </div>

                </div>


                {/* =================================================
                    PAGE HEADER
                ================================================= */}

                <section className="manage-page-heading">

                    <div>

                        <div className="manage-heading-label">

                            <FiMapPin />

                            DESTINATION MANAGEMENT

                        </div>


                        <h1>
                            Manage Destinations
                        </h1>


                        <p>
                            Organize, update and manage
                            every destination available
                            across your AVIORA travel
                            platform.
                        </p>

                    </div>


                    <button
                        className="gold-add-button"
                        onClick={openAddForm}
                    >

                        <FiPlus />

                        Add Destination

                    </button>

                </section>


                {/* =================================================
                    ALERTS
                ================================================= */}

                {message && (

                    <div className="manage-alert success">

                        <FiCheck />

                        <span>
                            {message}
                        </span>

                        <button
                            onClick={() =>
                                setMessage("")
                            }
                        >
                            <FiX />
                        </button>

                    </div>

                )}


                {error && (

                    <div className="manage-alert error">

                        <FiX />

                        <span>
                            {error}
                        </span>

                        <button
                            onClick={() =>
                                setError("")
                            }
                        >
                            <FiX />
                        </button>

                    </div>

                )}


                {/* =================================================
                    STATISTICS
                ================================================= */}

                <section className="dashboard-stat-grid">


                    <div className="dashboard-stat-card">

                        <div className="dashboard-stat-icon green">
                            <FiGlobe />
                        </div>

                        <div>

                            <span>
                                TOTAL DESTINATIONS
                            </span>

                            <strong>
                                {totalDestinations}
                            </strong>

                            <small>
                                All destinations
                            </small>

                        </div>

                    </div>


                    <div className="dashboard-stat-card">

                        <div className="dashboard-stat-icon gold">
                            <FiCheck />
                        </div>

                        <div>

                            <span>
                                ACTIVE
                            </span>

                            <strong>
                                {activeDestinations}
                            </strong>

                            <small>
                                Currently visible
                            </small>

                        </div>

                    </div>


                    <div className="dashboard-stat-card">

                        <div className="dashboard-stat-icon brown">
                            <FiLayers />
                        </div>

                        <div>

                            <span>
                                INACTIVE
                            </span>

                            <strong>
                                {inactiveDestinations}
                            </strong>

                            <small>
                                Hidden destinations
                            </small>

                        </div>

                    </div>


                    <div className="dashboard-stat-card">

                        <div className="dashboard-stat-icon olive">
                            <FiImage />
                        </div>

                        <div>

                            <span>
                                WITH IMAGES
                            </span>

                            <strong>
                                {destinationsWithImages}
                            </strong>

                            <small>
                                Image-ready records
                            </small>

                        </div>

                    </div>

                </section>


                {/* =================================================
                    FORM
                ================================================= */}

                {showForm && (

                    <section className="manage-form-section">

                        <div className="manage-form-card">


                            <div className="manage-form-top">

                                <div>

                                    <span>
                                        {formMode === "edit"
                                            ? "EDIT DESTINATION"
                                            : "CREATE DESTINATION"}
                                    </span>

                                    <h2>
                                        {formMode === "edit"
                                            ? "Update Destination"
                                            : "Add New Destination"}
                                    </h2>

                                    <p>
                                        Enter the information
                                        that will appear on
                                        your AVIORA destination
                                        pages.
                                    </p>

                                </div>


                                <button
                                    type="button"
                                    className="form-close"
                                    onClick={closeForm}
                                >
                                    <FiX />
                                </button>

                            </div>


                            <form
                                onSubmit={
                                    handleSubmit
                                }
                                className="manage-form"
                            >


                                {/* =================================
                                    BASIC INFORMATION
                                ================================= */}

                                <div className="form-block">

                                    <div className="form-block-heading">

                                        <div className="form-block-icon">
                                            <FiMapPin />
                                        </div>

                                        <div>

                                            <h3>
                                                Basic Information
                                            </h3>

                                            <p>
                                                Main destination details
                                            </p>

                                        </div>

                                    </div>


                                    <div className="admin-form-grid">


                                        <div className="admin-field">

                                            <label>
                                                Destination Name
                                                <b>*</b>
                                            </label>

                                            <input
                                                name="name"
                                                value={
                                                    form.name
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                placeholder="e.g. Goa Beach Escape"
                                                required
                                            />

                                        </div>


                                        <div className="admin-field">

                                            <label>
                                                Slug
                                                <b>*</b>
                                            </label>

                                            <input
                                                name="slug"
                                                value={
                                                    form.slug
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                placeholder="e.g. goa"
                                                required
                                            />

                                            <small>
                                                Used in the destination URL.
                                            </small>

                                        </div>


                                        <div className="admin-field">

                                            <label>
                                                City
                                            </label>

                                            <input
                                                name="city"
                                                value={
                                                    form.city
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                placeholder="e.g. Panaji"
                                            />

                                        </div>


                                        <div className="admin-field">

                                            <label>
                                                Country
                                                <b>*</b>
                                            </label>

                                            <input
                                                name="country"
                                                value={
                                                    form.country
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                placeholder="e.g. India"
                                                required
                                            />

                                        </div>


                                        <div className="admin-field full">

                                            <label>
                                                Destination Type
                                            </label>

                                            <input
                                                name="type"
                                                value={
                                                    form.type
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                placeholder="Beach, Adventure, Family, Luxury"
                                            />

                                            <small>
                                                Separate multiple types with commas.
                                            </small>

                                        </div>


                                        <div className="admin-field full">

                                            <label>
                                                Description
                                            </label>

                                            <textarea
                                                name="description"
                                                value={
                                                    form.description
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                placeholder="Write a detailed destination description..."
                                                rows="5"
                                            />

                                        </div>

                                    </div>

                                </div>


                                {/* =================================
                                    TRAVEL INFORMATION
                                ================================= */}

                                <div className="form-block">

                                    <div className="form-block-heading">

                                        <div className="form-block-icon">
                                            <FiCalendar />
                                        </div>

                                        <div>

                                            <h3>
                                                Travel Information
                                            </h3>

                                            <p>
                                                Pricing, timing and travel options
                                            </p>

                                        </div>

                                    </div>


                                    <div className="admin-form-grid">


                                        <div className="admin-field">

                                            <label>
                                                Best Time To Visit
                                            </label>

                                            <input
                                                name="best_time"
                                                value={
                                                    form.best_time
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                placeholder="October to March"
                                            />

                                        </div>


                                        <div className="admin-field">

                                            <label>
                                                Starting Price
                                            </label>

                                            <div className="price-input">

                                                <span>
                                                    ₹
                                                </span>

                                                <input
                                                    type="number"
                                                    name="starting_price"
                                                    value={
                                                        form.starting_price
                                                    }
                                                    onChange={
                                                        handleChange
                                                    }
                                                    placeholder="18999"
                                                    min="0"
                                                />

                                            </div>

                                        </div>


                                        <div className="admin-field full">

                                            <label>
                                                Transportation
                                            </label>

                                            <textarea
                                                name="transportation"
                                                value={
                                                    form.transportation
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                placeholder="Flight, Train, Bus, Car"
                                                rows="3"
                                            />

                                            <small>
                                                Separate options with commas.
                                            </small>

                                        </div>


                                        <div className="admin-field full">

                                            <label>
                                                Places To Visit
                                            </label>

                                            <textarea
                                                name="places_to_visit"
                                                value={
                                                    form.places_to_visit
                                                }
                                                onChange={
                                                    handleChange
                                                }
                                                placeholder="Baga Beach, Fort Aguada, Calangute Beach..."
                                                rows="4"
                                            />

                                            <small>
                                                Separate places with commas.
                                            </small>

                                        </div>

                                    </div>

                                </div>


                                {/* =================================
                                    IMAGES
                                ================================= */}

                                <div className="form-block">

                                    <div className="form-block-heading">

                                        <div className="form-block-icon">
                                            <FiImage />
                                        </div>

                                        <div>

                                            <h3>
                                                Destination Gallery
                                            </h3>

                                            <p>
                                                Add up to six destination images
                                            </p>

                                        </div>

                                    </div>


                                    <div className="admin-image-grid">

                                        {[
                                            "image1",
                                            "image2",
                                            "image3",
                                            "image4",
                                            "image5",
                                            "image6"
                                        ].map(
                                            (
                                                imageName,
                                                index
                                            ) => (

                                                <div
                                                    className="admin-image-field"
                                                    key={
                                                        imageName
                                                    }
                                                >

                                                    <div className="image-field-number">

                                                        {String(
                                                            index + 1
                                                        ).padStart(
                                                            2,
                                                            "0"
                                                        )}

                                                    </div>


                                                    <div className="image-field-content">

                                                        <label>
                                                            Image{" "}
                                                            {index + 1}
                                                        </label>


                                                        <input
                                                            name={
                                                                imageName
                                                            }
                                                            value={
                                                                form[
                                                                    imageName
                                                                ]
                                                            }
                                                            onChange={
                                                                handleChange
                                                            }
                                                            placeholder={
                                                                `goa${index + 1}.jpg`
                                                            }
                                                        />


                                                        {form[
                                                            imageName
                                                        ] && (

                                                            <div className="admin-image-preview">

                                                                <img
                                                                    src={getImageUrl(
                                                                        form[
                                                                            imageName
                                                                        ]
                                                                    )}
                                                                    alt={`Preview ${
                                                                        index + 1
                                                                    }`}
                                                                    onError={(
                                                                        event
                                                                    ) => {

                                                                        event.currentTarget.style.display =
                                                                            "none";

                                                                    }}
                                                                />

                                                            </div>

                                                        )}

                                                    </div>

                                                </div>

                                            )
                                        )}

                                    </div>


                                    <div className="image-note">

                                        <FiImage />

                                        <span>

                                            Enter only the image filename
                                            from{" "}

                                            <strong>
                                                public/explore_img
                                            </strong>

                                            , for example:

                                            <strong>
                                                goa1.jpg
                                            </strong>

                                        </span>

                                    </div>

                                </div>


                                {/* =================================
                                    STATUS
                                ================================= */}

                                <div className="form-block">

                                    <div className="form-block-heading">

                                        <div className="form-block-icon">
                                            <FiLayers />
                                        </div>

                                        <div>

                                            <h3>
                                                Visibility
                                            </h3>

                                            <p>
                                                Control whether visitors
                                                can see this destination
                                            </p>

                                        </div>

                                    </div>


                                    <div className="status-choice-grid">


                                        <button
                                            type="button"
                                            className={
                                                Number(
                                                    form.is_active
                                                ) === 1
                                                    ? "status-choice selected"
                                                    : "status-choice"
                                            }
                                            onClick={() =>
                                                setForm(
                                                    (prev) => ({
                                                        ...prev,
                                                        is_active: 1
                                                    })
                                                )
                                            }
                                        >

                                            <div className="status-circle">

                                                {Number(
                                                    form.is_active
                                                ) === 1 && (
                                                        <FiCheck />
                                                    )}

                                            </div>


                                            <div>

                                                <strong>
                                                    Active
                                                </strong>

                                                <span>
                                                    Visible on the website
                                                </span>

                                            </div>

                                        </button>


                                        <button
                                            type="button"
                                            className={
                                                Number(
                                                    form.is_active
                                                ) === 0
                                                    ? "status-choice selected"
                                                    : "status-choice"
                                            }
                                            onClick={() =>
                                                setForm(
                                                    (prev) => ({
                                                        ...prev,
                                                        is_active: 0
                                                    })
                                                )
                                            }
                                        >

                                            <div className="status-circle">

                                                {Number(
                                                    form.is_active
                                                ) === 0 && (
                                                        <FiCheck />
                                                    )}

                                            </div>


                                            <div>

                                                <strong>
                                                    Inactive
                                                </strong>

                                                <span>
                                                    Hidden from website visitors
                                                </span>

                                            </div>

                                        </button>

                                    </div>

                                </div>


                                {/* =================================
                                    BUTTONS
                                ================================= */}

                                <div className="manage-form-actions">

                                    <button
                                        type="button"
                                        className="form-cancel-button"
                                        onClick={closeForm}
                                        disabled={saving}
                                    >
                                        <FiX />
                                        Cancel
                                    </button>


                                    <button
                                        type="submit"
                                        className="form-save-button"
                                        disabled={saving}
                                    >

                                        {saving ? (

                                            <>
                                                <span className="button-spinner"></span>
                                                Saving...
                                            </>

                                        ) : (

                                            <>
                                                <FiSave />

                                                {formMode === "edit"
                                                    ? "Update Destination"
                                                    : "Save Destination"}

                                            </>

                                        )}

                                    </button>

                                </div>

                            </form>

                        </div>

                    </section>

                )}


                {/* =================================================
                    DESTINATION CONTROLS
                ================================================= */}

                <section className="destination-control-card">

                    <div className="destination-control-top">

                        <div>

                            <span className="control-label">
                                DESTINATION DIRECTORY
                            </span>

                            <h2>
                                All Destinations
                            </h2>

                        </div>


                        <button
                            className="control-refresh"
                            onClick={fetchDestinations}
                        >

                            <FiRefreshCw />

                            Refresh

                        </button>

                    </div>


                    <div className="destination-controls">


                        <div className="destination-search">

                            <FiSearch />

                            <input
                                type="text"
                                placeholder="Search by destination, city, country..."
                                value={search}
                                onChange={
                                    (event) =>
                                        setSearch(
                                            event.target.value
                                        )
                                }
                            />


                            {search && (

                                <button
                                    onClick={() =>
                                        setSearch("")
                                    }
                                >
                                    <FiX />
                                </button>

                            )}

                        </div>


                        <div className="destination-filter">

                            <FiLayers />

                            <select
                                value={statusFilter}
                                onChange={
                                    (event) =>
                                        setStatusFilter(
                                            event.target.value
                                        )
                                }
                            >

                                <option value="all">
                                    All Destinations
                                </option>

                                <option value="active">
                                    Active Only
                                </option>

                                <option value="inactive">
                                    Inactive Only
                                </option>

                            </select>

                            <FiChevronDown />

                        </div>

                    </div>

                </section>


                {/* =================================================
                    RESULTS
                ================================================= */}

                <div className="destination-result-bar">

                    <div>

                        <strong>
                            {
                                filteredDestinations.length
                            }
                        </strong>

                        <span>
                            destinations shown
                        </span>

                    </div>


                    {search && (

                        <div className="result-search">

                            Searching for

                            <strong>
                                "{search}"
                            </strong>

                        </div>

                    )}

                </div>


                {/* =================================================
                    EMPTY
                ================================================= */}

                {filteredDestinations.length === 0 ? (

                    <section className="destination-empty">

                        <div className="empty-gold-icon">
                            <FiMapPin />
                        </div>

                        <h2>
                            No destinations found
                        </h2>

                        <p>

                            {search
                                ? "Try changing your search or status filter."
                                : "Start building your destination directory by adding your first destination."
                            }

                        </p>


                        {!search && (

                            <button
                                onClick={
                                    openAddForm
                                }
                            >

                                <FiPlus />

                                Add Destination

                            </button>

                        )}

                    </section>

                ) : (

                    <section className="destination-admin-list">

                        {filteredDestinations.map(
                            (destination) => {

                                const id =
                                    destination.destination_id;


                                const images = [
                                    destination.image1,
                                    destination.image2,
                                    destination.image3,
                                    destination.image4,
                                    destination.image5,
                                    destination.image6
                                ].filter(Boolean);


                                const types =
                                    parseList(
                                        destination.type
                                    );


                                const places =
                                    parseList(
                                        destination.places_to_visit
                                    );


                                const transportation =
                                    parseList(
                                        destination.transportation
                                    );


                                const isActive =
                                    Number(
                                        destination.is_active
                                    ) === 1;


                                const isExpanded =
                                    expandedId === id;


                                return (

                                    <article
                                        className={
                                            isExpanded
                                                ? "destination-admin-card expanded"
                                                : "destination-admin-card"
                                        }
                                        key={id}
                                    >

                                        {/* ==========================
                                            MAIN CARD
                                        ========================== */}

                                        <div className="destination-card-inner">


                                            {/* IMAGE */}

                                            <div className="destination-card-photo">

                                                {destination.image1 ? (

                                                    <img
                                                        src={getImageUrl(
                                                            destination.image1
                                                        )}
                                                        alt={
                                                            destination.name
                                                        }
                                                        onError={
                                                            (
                                                                event
                                                            ) => {

                                                                event.currentTarget.style.display =
                                                                    "none";

                                                            }
                                                        }
                                                    />

                                                ) : (

                                                    <div className="destination-no-photo">

                                                        <FiImage />

                                                        <span>
                                                            No Image
                                                        </span>

                                                    </div>

                                                )}


                                                <span
                                                    className={
                                                        isActive
                                                            ? "card-status active"
                                                            : "card-status inactive"
                                                    }
                                                >

                                                    <span></span>

                                                    {
                                                        isActive
                                                            ? "ACTIVE"
                                                            : "INACTIVE"
                                                    }

                                                </span>


                                                <div className="photo-number">

                                                    #
                                                    {id}

                                                </div>

                                            </div>


                                            {/* CONTENT */}

                                            <div className="destination-card-body">


                                                <div className="destination-card-header">

                                                    <div>

                                                        <div className="destination-location">

                                                            <FiMapPin />

                                                            {
                                                                destination.city ||
                                                                "Location not specified"
                                                            }

                                                            {
                                                                destination.country
                                                                    ? `, ${destination.country}`
                                                                    : ""
                                                            }

                                                        </div>


                                                        <h2>
                                                            {
                                                                destination.name
                                                            }
                                                        </h2>

                                                    </div>


                                                    <span className="destination-code">

                                                        #
                                                        {
                                                            String(
                                                                id
                                                            ).padStart(
                                                                3,
                                                                "0"
                                                            )
                                                        }

                                                    </span>

                                                </div>


                                                {types.length > 0 && (

                                                    <div className="destination-tags">

                                                        {types
                                                            .slice(
                                                                0,
                                                                5
                                                            )
                                                            .map(
                                                                (
                                                                    type,
                                                                    index
                                                                ) => (

                                                                    <span
                                                                        key={
                                                                            index
                                                                        }
                                                                    >

                                                                        {
                                                                            type
                                                                        }

                                                                    </span>

                                                                )
                                                            )}

                                                    </div>

                                                )}


                                                <div className="destination-card-info">


                                                    <div className="destination-info-item">

                                                        <div className="info-item-icon">
                                                            <FiDollarSign />
                                                        </div>

                                                        <div>

                                                            <span>
                                                                STARTING FROM
                                                            </span>

                                                            <strong>
                                                                {
                                                                    formatPrice(
                                                                        destination.starting_price
                                                                    )
                                                                }
                                                            </strong>

                                                        </div>

                                                    </div>


                                                    <div className="destination-info-item">

                                                        <div className="info-item-icon">
                                                            <FiCalendar />
                                                        </div>

                                                        <div>

                                                            <span>
                                                                BEST TIME
                                                            </span>

                                                            <strong>
                                                                {
                                                                    destination.best_time ||
                                                                    "Throughout the year"
                                                                }
                                                            </strong>

                                                        </div>

                                                    </div>


                                                    <div className="destination-info-item">

                                                        <div className="info-item-icon">
                                                            <FiImage />
                                                        </div>

                                                        <div>

                                                            <span>
                                                                GALLERY
                                                            </span>

                                                            <strong>
                                                                {
                                                                    images.length
                                                                }{" "}
                                                                / 6 Images
                                                            </strong>

                                                        </div>

                                                    </div>


                                                </div>


                                                {
                                                    destination.description && (

                                                        <p className="destination-description">

                                                            {
                                                                destination.description
                                                            }

                                                        </p>

                                                    )
                                                }


                                                <div className="destination-actions">


                                                    <button
                                                        className="details-action"
                                                        onClick={() =>
                                                            setExpandedId(
                                                                isExpanded
                                                                    ? null
                                                                    : id
                                                            )
                                                        }
                                                    >

                                                        <FiEye />

                                                        {
                                                            isExpanded
                                                                ? "Hide Details"
                                                                : "View Details"
                                                        }

                                                        {
                                                            isExpanded
                                                                ? <FiChevronUp />
                                                                : <FiChevronDown />
                                                        }

                                                    </button>


                                                    <button
                                                        className="edit-action"
                                                        onClick={() =>
                                                            openEditForm(
                                                                destination
                                                            )
                                                        }
                                                    >

                                                        <FiEdit2 />

                                                        Edit

                                                    </button>


                                                    <button
                                                        className="delete-action"
                                                        onClick={() =>
                                                            handleDelete(
                                                                id,
                                                                destination.name
                                                            )
                                                        }
                                                    >

                                                        <FiTrash2 />

                                                        Delete

                                                    </button>

                                                </div>

                                            </div>

                                        </div>


                                        {/* =================================================
                                            EXPANDED DETAILS
                                        ================================================= */}

                                        {isExpanded && (

                                            <div className="destination-expanded">


                                                <div className="expanded-heading">

                                                    <div>

                                                        <span>
                                                            DESTINATION DETAILS
                                                        </span>

                                                        <h3>
                                                            Complete Information
                                                        </h3>

                                                    </div>


                                                    <button
                                                        onClick={() =>
                                                            setExpandedId(
                                                                null
                                                            )
                                                        }
                                                    >
                                                        <FiX />
                                                    </button>

                                                </div>


                                                <div className="expanded-grid">


                                                    <div className="expanded-information">

                                                        <h4>
                                                            <FiMapPin />
                                                            Destination Information
                                                        </h4>


                                                        <div className="expanded-data-grid">


                                                            <div>
                                                                <span>
                                                                    Slug
                                                                </span>

                                                                <strong>
                                                                    {
                                                                        destination.slug ||
                                                                        "—"
                                                                    }
                                                                </strong>
                                                            </div>


                                                            <div>
                                                                <span>
                                                                    City
                                                                </span>

                                                                <strong>
                                                                    {
                                                                        destination.city ||
                                                                        "—"
                                                                    }
                                                                </strong>
                                                            </div>


                                                            <div>
                                                                <span>
                                                                    Country
                                                                </span>

                                                                <strong>
                                                                    {
                                                                        destination.country ||
                                                                        "—"
                                                                    }
                                                                </strong>
                                                            </div>


                                                            <div>
                                                                <span>
                                                                    Best Time
                                                                </span>

                                                                <strong>
                                                                    {
                                                                        destination.best_time ||
                                                                        "—"
                                                                    }
                                                                </strong>
                                                            </div>


                                                            <div>
                                                                <span>
                                                                    Starting Price
                                                                </span>

                                                                <strong>
                                                                    {
                                                                        formatPrice(
                                                                            destination.starting_price
                                                                        )
                                                                    }
                                                                </strong>
                                                            </div>

                                                        </div>


                                                        {
                                                            destination.description && (

                                                                <div className="expanded-description">

                                                                    <span>
                                                                        DESCRIPTION
                                                                    </span>

                                                                    <p>
                                                                        {
                                                                            destination.description
                                                                        }
                                                                    </p>

                                                                </div>

                                                            )
                                                        }

                                                    </div>


                                                    <div className="expanded-side-info">


                                                        <div className="expanded-mini-card">

                                                            <span>
                                                                STATUS
                                                            </span>

                                                            <strong
                                                                className={
                                                                    isActive
                                                                        ? "green-text"
                                                                        : "muted-text"
                                                                }
                                                            >
                                                                {
                                                                    isActive
                                                                        ? "Active"
                                                                        : "Inactive"
                                                                }
                                                            </strong>

                                                        </div>


                                                        <div className="expanded-mini-card">

                                                            <span>
                                                                IMAGES
                                                            </span>

                                                            <strong>
                                                                {
                                                                    images.length
                                                                }
                                                                {" / 6"}
                                                            </strong>

                                                        </div>


                                                        <div className="expanded-mini-card">

                                                            <span>
                                                                PLACES
                                                            </span>

                                                            <strong>
                                                                {
                                                                    places.length
                                                                }
                                                            </strong>

                                                        </div>

                                                    </div>

                                                </div>


                                                {places.length > 0 && (

                                                    <div className="expanded-section">

                                                        <h4>

                                                            <FiMapPin />

                                                            Places To Visit

                                                        </h4>


                                                        <div className="expanded-tags">

                                                            {
                                                                places.map(
                                                                    (
                                                                        place,
                                                                        index
                                                                    ) => (

                                                                        <span
                                                                            key={
                                                                                index
                                                                            }
                                                                        >

                                                                            <FiCheck />

                                                                            {
                                                                                place
                                                                            }

                                                                        </span>

                                                                    )
                                                                )
                                                            }

                                                        </div>

                                                    </div>

                                                )}


                                                {transportation.length > 0 && (

                                                    <div className="expanded-section">

                                                        <h4>

                                                            <FiNavigation />

                                                            Transportation

                                                        </h4>


                                                        <div className="expanded-tags">

                                                            {
                                                                transportation.map(
                                                                    (
                                                                        transport,
                                                                        index
                                                                    ) => (

                                                                        <span
                                                                            key={
                                                                                index
                                                                            }
                                                                        >

                                                                            <FiNavigation />

                                                                            {
                                                                                transport
                                                                            }

                                                                        </span>

                                                                    )
                                                                )
                                                            }

                                                        </div>

                                                    </div>

                                                )}


                                                {images.length > 0 && (

                                                    <div className="expanded-section">

                                                        <h4>

                                                            <FiImage />

                                                            Destination Gallery

                                                        </h4>


                                                        <div className="expanded-gallery">

                                                            {
                                                                images.map(
                                                                    (
                                                                        image,
                                                                        index
                                                                    ) => (

                                                                        <div
                                                                            className="expanded-gallery-item"
                                                                            key={
                                                                                index
                                                                            }
                                                                        >

                                                                            <img
                                                                                src={getImageUrl(
                                                                                    image
                                                                                )}
                                                                                alt={`${destination.name} ${index + 1}`}
                                                                            />

                                                                            <span>
                                                                                IMAGE{" "}
                                                                                {
                                                                                    index + 1
                                                                                }
                                                                            </span>

                                                                        </div>

                                                                    )
                                                                )
                                                            }

                                                        </div>

                                                    </div>

                                                )}


                                                <div className="expanded-bottom">

                                                    <button
                                                        onClick={() =>
                                                            openEditForm(
                                                                destination
                                                            )
                                                        }
                                                    >

                                                        <FiEdit2 />

                                                        Edit This Destination

                                                    </button>

                                                </div>

                                            </div>

                                        )}

                                    </article>

                                );

                            }
                        )}

                    </section>

                )}


                <footer className="manage-footer">

                    <span>
                        © 2026 AVIORA Travels
                    </span>

                    <span>
                        Admin Destination Management
                    </span>

                </footer>

            </main>

        </div>

    );

}

export default ManageDestination;