import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import {
    FiHome,
    FiMapPin,
    FiPackage,
    FiCalendar,
    FiSettings,
    FiArrowLeft,
    FiEdit2,
    FiClock,
    FiStar,
    FiCheckCircle,
    FiXCircle,
    FiDollarSign,
    FiMap,
    FiCoffee,
    FiTruck,
    FiActivity,
    FiImage
} from "react-icons/fi";

import "./AdminPackageDetails.css";
import AdminSidebar from "./AdminSidebar";


function AdminPackageDetails() {

    const { packageCode } = useParams();
    const navigate = useNavigate();

    const [packageData, setPackageData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedImage, setSelectedImage] = useState(0);


    // =====================================================
    // FETCH PACKAGE
    // =====================================================
    useEffect(() => {
        const fetchPackage = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `http://localhost:5000/api/packages/${encodeURIComponent(packageCode)}`
                );

                if (!response.ok) {
                    throw new Error("Unable to load package details.");
                }

                const data = await response.json();

                // -------------------------------------------------
                // DESTINATION FALLBACK
                // If package API does not return destination name,
                // get it using destination_id.
                // -------------------------------------------------

                if (
                    !data.destination &&
                    data.destination_id
                ) {
                    try {
                        const destinationResponse = await fetch(
                            "http://localhost:5000/api/admin/destinations"
                        );

                        if (destinationResponse.ok) {
                            const destinations =
                                await destinationResponse.json();

                            const matchedDestination =
                                destinations.find(
                                    (destination) =>
                                        Number(
                                            destination.destination_id
                                        ) ===
                                        Number(
                                            data.destination_id
                                        )
                                );

                            if (matchedDestination) {
                                data.destination =
                                    matchedDestination.name;

                                data.city =
                                    matchedDestination.city;

                                data.country =
                                    matchedDestination.country;
                            }
                        }
                    } catch (destinationError) {
                        console.error(
                            "Error loading destination:",
                            destinationError
                        );
                    }
                }

                console.log(
                    "ADMIN PACKAGE DATA:",
                    data
                );

                console.log(
                    "DESTINATION ID:",
                    data.destination_id
                );

                console.log(
                    "DESTINATION NAME:",
                    data.destination
                );

                setPackageData(data);

            } catch (err) {
                console.error(
                    "Error loading admin package details:",
                    err
                );

                setError(
                    err.message ||
                    "Unable to load package details."
                );

            } finally {
                setLoading(false);
            }
        };

        if (packageCode) {
            fetchPackage();
        }
    }, [packageCode]);

    // =====================================================
    // HELPERS
    // =====================================================

    const formatPrice = (price) => {

        return Number(price || 0).toLocaleString(
            "en-IN",
            {
                maximumFractionDigits: 0
            }
        );

    };


    const getImages = () => {

        if (!packageData) {
            return [];
        }

        const imageValues = [
            packageData.image1,
            packageData.image2,
            packageData.image3,
            packageData.image4
        ];

        return imageValues
            .filter(Boolean)
            .map((image) => {

                let imagePath = String(image).trim();

                if (!imagePath) {
                    return null;
                }

                // Full URL
                if (
                    imagePath.startsWith("http://") ||
                    imagePath.startsWith("https://")
                ) {
                    return imagePath;
                }

                imagePath = imagePath.replace(/\\/g, "/");

                // Remove public/ if stored in DB
                imagePath = imagePath.replace(/^public\//i, "");

                // Already has package image folder
                if (
                    imagePath.startsWith("/package_img/") ||
                    imagePath.startsWith("/package_image/")
                ) {
                    return imagePath;
                }

                if (
                    imagePath.startsWith("package_img/") ||
                    imagePath.startsWith("package_image/")
                ) {
                    return `/${imagePath}`;
                }

                // Already absolute frontend path
                if (imagePath.startsWith("/")) {
                    return imagePath;
                }

                // If DB stores folder/package/image
                if (
                    imagePath.includes("/package_img/") ||
                    imagePath.includes("/package_image/")
                ) {
                    return imagePath.startsWith("/")
                        ? imagePath
                        : `/${imagePath}`;
                }

                // Normal filename
                return `/package_img/${packageData.package_code}/${imagePath}`;

            })
            .filter(Boolean);

    };


    const images = getImages();

    const getDestinationName = () => {
        if (!packageData) {
            return "N/A";
        }

        if (
            packageData.destination &&
            String(packageData.destination).trim()
        ) {
            return String(packageData.destination).trim();
        }

        if (
            packageData.destination_name &&
            String(packageData.destination_name).trim()
        ) {
            return String(packageData.destination_name).trim();
        }

        if (
            packageData.city &&
            String(packageData.city).trim()
        ) {
            return String(packageData.city).trim();
        }

        if (
            packageData.country &&
            String(packageData.country).trim()
        ) {
            return String(packageData.country).trim();
        }

        return "N/A";
    };
    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="avipd-loading-page">

                <div className="avipd-loading-box">

                    <FiPackage className="avipd-loading-icon" />

                    <h2>Loading Package</h2>

                    <p>
                        Please wait while the package details are loaded.
                    </p>

                </div>

            </div>

        );

    }


    // =====================================================
    // ERROR
    // =====================================================

    if (error || !packageData) {

        return (

            <div className="avipd-error-page">

                <div className="avipd-error-box">

                    <FiXCircle className="avipd-error-icon" />

                    <h2>Package Not Found</h2>

                    <p>
                        {error || "The requested package could not be found."}
                    </p>

                    <button
                        className="avipd-back-button"
                        onClick={() =>
                            navigate("/manage-packages")
                        }
                    >
                        <FiArrowLeft />
                        Back to Manage Packages
                    </button>

                </div>

            </div>

        );

    }


    // =====================================================
    // MAIN PAGE
    // =====================================================

    return (

        <div className="avipd-page">


            {/* =================================================
                SIDEBAR
            ================================================= */}
<AdminSidebar/>


            {/* =================================================
                MAIN CONTENT
            ================================================= */}

            <main className="avipd-main">


                {/* HEADER */}

                <header className="avipd-header">

                    <div>

                        <p className="avipd-breadcrumb">

                            AVIORA

                            <span>/</span>

                            Manage Packages

                            <span>/</span>

                            Package Details

                        </p>

                        <h1>Package Details</h1>

                        <p className="avipd-header-description">
                            View complete information about this travel package.
                        </p>

                    </div>


                    <div className="avipd-header-admin">

                        <div className="avipd-header-avatar">
                            A
                        </div>

                        <div>

                            <strong>Admin</strong>

                            <small>Administrator</small>

                        </div>

                    </div>

                </header>


                {/* =================================================
                    TOP ACTION BAR
                ================================================= */}

                <div className="avipd-action-bar">

                    <button
                        className="avipd-return-button"
                        onClick={() =>
                            navigate("/manage-packages")
                        }
                    >
                        <FiArrowLeft />
                        Back to Packages
                    </button>


                    <button
                        className="avipd-edit-button"
                        onClick={() =>
                            navigate("/manage-packages")
                        }
                    >
                        <FiEdit2 />
                        Edit Package
                    </button>

                </div>


                {/* =================================================
                    PACKAGE HERO
                ================================================= */}

                <section className="avipd-package-header">

                    <div className="avipd-package-heading">

                        <div className="avipd-package-icon">
                            <FiPackage />
                        </div>

                        <div>

                            <div className="avipd-package-code">
                                {packageData.package_code || "N/A"}
                            </div>

                            <h2>
                                {packageData.package_name || "Unnamed Package"}
                            </h2>

                            <div className="avipd-package-meta">

                                <span>
                                    <FiMapPin />
                                    {getDestinationName()}
                                </span>

                                <span>
                                    <FiClock />
                                    {packageData.duration_days || 0} Days /
                                    {" "}
                                    {packageData.duration_nights || 0} Nights
                                </span>

                                <span>
                                    <FiStar />
                                    {packageData.category || "General"}
                                </span>

                            </div>

                        </div>

                    </div>


                    <div className="avipd-package-statuses">

                        {Number(packageData.is_active) === 1 ? (

                            <span className="avipd-active-status">
                                <FiCheckCircle />
                                Active
                            </span>

                        ) : (

                            <span className="avipd-inactive-status">
                                <FiXCircle />
                                Inactive
                            </span>

                        )}


                        {Number(packageData.is_featured) === 1 && (

                            <span className="avipd-featured-status">
                                <FiStar />
                                Featured
                            </span>

                        )}

                    </div>

                </section>


                {/* =================================================
                    IMAGE + BASIC INFORMATION
                ================================================= */}

                <section className="avipd-main-grid">


                    {/* IMAGE GALLERY */}

                    <div className="avipd-card avipd-gallery-card">

                        <div className="avipd-card-heading">

                            <div>

                                <h3>
                                    <FiImage />
                                    Package Images
                                </h3>

                                <p>
                                    Images associated with this package.
                                </p>

                            </div>

                        </div>


                        {images.length > 0 ? (

                            <>

                                <div className="avipd-main-image">

                                    <img
                                        src={images[selectedImage]}
                                        alt={packageData.package_name}
                                        onError={(e) => {
                                            e.target.style.display = "none";
                                        }}
                                    />

                                </div>


                                <div className="avipd-thumbnail-row">

                                    {images.map((image, index) => (

                                        <button
                                            key={index}
                                            className={
                                                selectedImage === index
                                                    ? "avipd-thumbnail avipd-thumbnail-active"
                                                    : "avipd-thumbnail"
                                            }
                                            onClick={() =>
                                                setSelectedImage(index)
                                            }
                                        >

                                            <img
                                                src={image}
                                                alt={`Package ${index + 1}`}
                                            />

                                        </button>

                                    ))}

                                </div>

                            </>

                        ) : (

                            <div className="avipd-no-images">

                                <FiImage />

                                <strong>
                                    No package images
                                </strong>

                                <span>
                                    No images have been added for this package.
                                </span>

                            </div>

                        )}

                    </div>


                    {/* BASIC INFORMATION */}

                    <div className="avipd-card">

                        <div className="avipd-card-heading">

                            <div>

                                <h3>
                                    <FiPackage />
                                    Package Information
                                </h3>

                                <p>
                                    Basic package information.
                                </p>

                            </div>

                        </div>


                        <div className="avipd-information-list">

                            <div className="avipd-information-item">

                                <span>Package Name</span>

                                <strong>
                                    {packageData.package_name || "N/A"}
                                </strong>

                            </div>


                            <div className="avipd-information-item">

                                <span>Package Code</span>

                                <strong>
                                    {packageData.package_code || "N/A"}
                                </strong>

                            </div>


                            <div className="avipd-information-item">

                                <span>Destination</span>

                                <strong>
                                    {getDestinationName()}
                                </strong>

                            </div>


                            <div className="avipd-information-item">

                                <span>Category</span>

                                <strong>
                                    {packageData.category || "General"}
                                </strong>

                            </div>


                            <div className="avipd-information-item">

                                <span>Duration</span>

                                <strong>
                                    {packageData.duration_days || 0} Days /{" "}
                                    {packageData.duration_nights || 0} Nights
                                </strong>

                            </div>


                            <div className="avipd-information-item avipd-price-item">

                                <span>Package Price</span>

                                <strong>
                                    ₹{formatPrice(packageData.price)}
                                </strong>

                            </div>

                        </div>

                    </div>

                </section>


                {/* =================================================
                    DESCRIPTION
                ================================================= */}

                <section className="avipd-card">

                    <div className="avipd-card-heading">

                        <div>

                            <h3>
                                <FiMap />
                                Package Description
                            </h3>

                            <p>
                                Description provided for this package.
                            </p>

                        </div>

                    </div>


                    <div className="avipd-description">

                        {packageData.description ? (

                            <p>
                                {packageData.description}
                            </p>

                        ) : (

                            <span className="avipd-empty-value">
                                No description available.
                            </span>

                        )}

                    </div>

                </section>


                {/* =================================================
                    HOTEL INFORMATION
                ================================================= */}
                <section className="avipd-card">
                    <div className="avipd-card-heading">
                        <div>
                            <h3>
                                <FiHome />
                                Hotel Information
                            </h3>
                            <p>
                                Accommodation details for this package.
                            </p>
                        </div>
                    </div>

                    <div className="avipd-hotel-layout">

                        {/* HOTEL IMAGE - LEFT */}
                        <div className="avipd-hotel-image-wrapper">
                            {packageData.hotel_image ? (
                                <img
                                    src={packageData.hotel_image}
                                    alt={packageData.hotel_name || "Hotel"}
                                    className="avipd-hotel-image"
                                    onError={(e) => {
                                        console.error(
                                            "HOTEL IMAGE FAILED:",
                                            packageData.hotel_name,
                                            packageData.hotel_image
                                        );
                                        e.currentTarget.style.display = "none";
                                    }}
                                />
                            ) : (
                                <div className="avipd-no-hotel-image">
                                    <FiImage />
                                    <span>No hotel image available</span>
                                </div>
                            )}
                        </div>

                        {/* HOTEL DETAILS - RIGHT */}
                        <div className="avipd-hotel-details">

                            <div className="avipd-detail-box">
                                <span>Hotel Name</span>
                                <strong>
                                    {packageData.hotel_name || "N/A"}
                                </strong>
                            </div>

                            <div className="avipd-detail-box">
                                <span>Hotel Rating</span>
                                <strong className="avipd-rating-value">
                                    <FiStar />
                                    {packageData.hotel_rating
                                        ? `${packageData.hotel_rating} / 5`
                                        : "N/A"}
                                </strong>
                            </div>

                            <div className="avipd-detail-box">
                                <span>Room Type</span>
                                <strong>
                                    {packageData.room_type || "N/A"}
                                </strong>
                            </div>

                            <div className="avipd-detail-box avipd-detail-full">
                                <span>Hotel Facilities</span>
                                <p>
                                    {packageData.hotel_facilities || "N/A"}
                                </p>
                            </div>

                        </div>
                    </div>
                </section>
                {/* =================================================
                    TRAVEL EXPERIENCE
                ================================================= */}

                <section className="avipd-card">

                    <div className="avipd-card-heading">

                        <div>

                            <h3>
                                <FiActivity />
                                Travel Experience
                            </h3>

                            <p>
                                Activities, places, food and transportation.
                            </p>

                        </div>

                    </div>


                    <div className="avipd-experience-grid">


                        <div className="avipd-experience-box">

                            <div className="avipd-experience-icon">
                                <FiActivity />
                            </div>

                            <div>

                                <span>Activities</span>

                                <p>
                                    {packageData.activities || "N/A"}
                                </p>

                            </div>

                        </div>


                        <div className="avipd-experience-box">

                            <div className="avipd-experience-icon">
                                <FiMapPin />
                            </div>

                            <div>

                                <span>Places to Visit</span>

                                <p>
                                    {packageData.places_to_visit || "N/A"}
                                </p>

                            </div>

                        </div>


                        <div className="avipd-experience-box">

                            <div className="avipd-experience-icon">
                                <FiCoffee />
                            </div>

                            <div>

                                <span>Famous Food</span>

                                <p>
                                    {packageData.famous_food || "N/A"}
                                </p>

                            </div>

                        </div>


                        <div className="avipd-experience-box">

                            <div className="avipd-experience-icon">
                                <FiTruck />
                            </div>

                            <div>

                                <span>Transportation</span>

                                <p>
                                    {packageData.transportation || "N/A"}
                                </p>

                            </div>

                        </div>


                        <div className="avipd-experience-box">

                            <div className="avipd-experience-icon">
                                <FiCoffee />
                            </div>

                            <div>

                                <span>Meals</span>

                                <p>
                                    {packageData.meals || "N/A"}
                                </p>

                            </div>

                        </div>

                    </div>

                </section>


                {/* =================================================
                    ITINERARY
                ================================================= */}

                <section className="avipd-card">

                    <div className="avipd-card-heading">

                        <div>

                            <h3>
                                <FiCalendar />
                                Itinerary
                            </h3>

                            <p>
                                Complete day-by-day travel itinerary.
                            </p>

                        </div>

                    </div>


                    <div className="avipd-itinerary">

                        {packageData.itinerary ? (

                            <p>
                                {packageData.itinerary}
                            </p>

                        ) : (

                            <span className="avipd-empty-value">
                                No itinerary available.
                            </span>

                        )}

                    </div>

                </section>


                {/* =================================================
                    PACKAGE SETTINGS
                ================================================= */}

                <section className="avipd-card avipd-settings-card">

                    <div className="avipd-card-heading">

                        <div>

                            <h3>
                                <FiSettings />
                                Package Status
                            </h3>

                            <p>
                                Current visibility and package status.
                            </p>

                        </div>

                    </div>


                    <div className="avipd-settings-grid">


                        <div className="avipd-setting-item">

                            <div className="avipd-setting-icon">

                                {Number(packageData.is_active) === 1
                                    ? <FiCheckCircle />
                                    : <FiXCircle />
                                }

                            </div>

                            <div>

                                <span>Package Status</span>

                                <strong>

                                    {Number(packageData.is_active) === 1
                                        ? "Active"
                                        : "Inactive"
                                    }

                                </strong>

                            </div>

                        </div>


                        <div className="avipd-setting-item">

                            <div className="avipd-setting-icon">

                                <FiStar />

                            </div>

                            <div>

                                <span>Featured Status</span>

                                <strong>

                                    {Number(packageData.is_featured) === 1
                                        ? "Featured Package"
                                        : "Regular Package"
                                    }

                                </strong>

                            </div>

                        </div>


                    </div>

                </section>


                {/* =================================================
                    BOTTOM ACTION
                ================================================= */}

                <div className="avipd-bottom-action">

                    <button
                        className="avipd-return-button"
                        onClick={() =>
                            navigate("/manage-packages")
                        }
                    >
                        <FiArrowLeft />
                        Back to Manage Packages
                    </button>

                </div>


            </main>

        </div>

    );

}


export default AdminPackageDetails;