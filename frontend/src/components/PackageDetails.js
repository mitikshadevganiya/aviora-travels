import React, { useEffect, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
    Link,
    useParams,
    useNavigate
} from "react-router-dom";

import {
    FiArrowLeft,
    FiArrowRight,
    FiHeart,
    FiMapPin,
    FiCalendar,
    FiStar,
    FiClock,
    FiCheck,
    FiHome,
    FiTruck,
    FiCoffee,
    FiCompass,
    FiCamera,
    FiMoon,
    FiSun,
    FiChevronDown
} from "react-icons/fi";

import "./PackageDetails.css";


function PackageDetails() {

    const { packageCode } = useParams();

    const navigate = useNavigate();


    const [packageData, setPackageData] = useState(null);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [wishlist, setWishlist] = useState(false);

    const [darkMode, setDarkMode] = useState(false);

    const [activeImage, setActiveImage] = useState(0);

    const [openDay, setOpenDay] = useState(0);


    // =====================================================
    // GET PACKAGE
    // =====================================================

    // =====================================================
// GET PACKAGE
// =====================================================

useEffect(() => {

    setLoading(true);
    setError("");

    console.log(
        "PACKAGE CODE:",
        packageCode
    );

    fetch(
        `http://localhost:5000/api/packages/${packageCode}`
    )
        .then((response) => {

            console.log(
                "RESPONSE STATUS:",
                response.status
            );

            if (!response.ok) {

                throw new Error(
                    "Package could not be found."
                );

            }

            return response.json();

        })
        .then((data) => {

            console.log(
                "PACKAGE DATA:",
                data
            );

            const packageInfo =
                data.package || data;

            setPackageData(packageInfo);

            setLoading(false);

        })
        .catch((error) => {

            console.error(
                "PACKAGE DETAILS ERROR:",
                error
            );

            setError(
                error.message ||
                "Unable to load this travel package."
            );

            setLoading(false);

        });

}, [packageCode]);

    // =====================================================
    // IMAGES
    // =====================================================
    const getImagePath = (image) => {

        if (!image) {
            return null;
        }

        image = String(image).trim();

        if (
            image.startsWith("http://") ||
            image.startsWith("https://")
        ) {
            return image;
        }

        image = image.replace(/^public\//, "");

        if (image.startsWith("/")) {
            return image;
        }

        if (image.startsWith("package_img/")) {
            return "/" + image;
        }

        return "/package_img/" + image;
    };


    const images = packageData
        ? [
            getImagePath(packageData.image1),
            getImagePath(packageData.image2),
            getImagePath(packageData.image3),
            getImagePath(packageData.image4)
        ].filter(Boolean)
        : [];


    // =====================================================
    // TEXT LIST
    // =====================================================

    const makeList = (text) => {

        if (!text) {
            return [];
        }

        return text
            .split(/\r?\n|,|;/)
            .map(
                (item) =>
                    item.trim()
            )
            .filter(Boolean);

    };


    const activities =
        makeList(
            packageData?.activities
        );

    const places =
        makeList(
            packageData?.places_to_visit
        );

    const foods =
        makeList(
            packageData?.famous_food
        );

    const transport =
        makeList(
            packageData?.transportation
        );

    const meals =
        makeList(
            packageData?.meals
        );

    const facilities =
        makeList(
            packageData?.hotel_facilities
        );


    // =====================================================
    // ITINERARY
    // =====================================================

    const itinerary =
        packageData?.itinerary
            ? packageData.itinerary
                .split(/\r?\n|;/)
                .map(
                    (item) =>
                        item.trim()
                )
                .filter(Boolean)
            : [];


    // =====================================================
    // WISHLIST
    // =====================================================

    useEffect(() => {

        if (!packageData) {
            return;
        }

        const savedWishlist =
            JSON.parse(
                localStorage.getItem(
                    "avioraWishlist"
                )
            ) || [];

        setWishlist(
            savedWishlist.includes(
                packageData.package_id
            )
        );

    }, [packageData]);


    const toggleWishlist = () => {

        if (!packageData) {
            return;
        }

        const savedWishlist =
            JSON.parse(
                localStorage.getItem(
                    "avioraWishlist"
                )
            ) || [];


        let updatedWishlist;


        if (
            savedWishlist.includes(
                packageData.package_id
            )
        ) {

            updatedWishlist =
                savedWishlist.filter(
                    (id) =>
                        id !==
                        packageData.package_id
                );

            setWishlist(false);

        } else {

            updatedWishlist = [
                ...savedWishlist,
                packageData.package_id
            ];

            setWishlist(true);

        }


        localStorage.setItem(
            "avioraWishlist",
            JSON.stringify(
                updatedWishlist
            )
        );

    };


    // =====================================================
    // BOOKING
    // =====================================================
const handleBooking = () => {
    if (!packageData) {
        return;
    }

    navigate(`/booking/${packageData.package_code}`);
};

    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="details-page light-theme">

                <div className="details-loader">

                    <div className="details-loader-circle"></div>

                    <h2>
                        Preparing your journey...
                    </h2>

                    <p>
                        Gathering all the details for you.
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

            <div className="details-error">

                <div className="error-icon">
                    !
                </div>

                <h1>
                    Journey not found
                </h1>

                <p>
                    {
                        error ||
                        "This package is no longer available."
                    }
                </p>

                <Link
                    to="/packages"
                    className="error-button"
                >

                    <FiArrowLeft />

                    Back to Packages

                </Link>

            </div>

        );

    }


    // =====================================================
    // MAIN
    // =====================================================

    return (

        <div
            className={
                darkMode
                    ? "details-page dark-theme"
                    : "details-page light-theme"
            }
        >

            {/* =================================================
                NAVBAR
            ================================================= */}

            
            <Header
    darkMode={darkMode}
    setDarkMode={setDarkMode}
/>  

            {/* =================================================
                HERO / GALLERY
            ================================================= */}

            <section className="details-hero">

                <div className="hero-back">

                    <Link to="/packages">

                        <FiArrowLeft />

                        <span>
                            Back to packages
                        </span>

                    </Link>

                </div>


                <div className="details-gallery">

                    <div className="gallery-main">

                        {images.length > 0 ? (

                            <img
                                src={
                                    images[activeImage]
                                }
                                alt={
                                    packageData.package_name
                                }
                            />

                        ) : (

                            <div className="no-image">
                                No image available
                            </div>

                        )}


                        <div className="gallery-gradient"></div>


                        <div className="gallery-main-content">

                            <span className="gallery-category">

                                {packageData.category}

                            </span>


                            <h1>

                                {
                                    packageData.package_name
                                }

                            </h1>


                            <div className="gallery-location">

                                <FiMapPin />

                                <span>
                                    {
                                        packageData.destination
                                    }
                                </span>

                            </div>

                        </div>


                        <div className="gallery-counter">

                            <strong>
                                {String(
                                    activeImage + 1
                                ).padStart(2, "0")}
                            </strong>

                            <span>
                                /
                            </span>

                            <span>
                                {String(
                                    images.length
                                ).padStart(2, "0")}
                            </span>

                        </div>

                    </div>


                    {images.length > 1 && (

                        <div className="gallery-thumbnails">

                            {images.map(
                                (image, index) => (

                                    <button
                                        key={index}
                                        className={
                                            activeImage === index
                                                ? "gallery-thumbnail active"
                                                : "gallery-thumbnail"
                                        }
                                        onClick={() =>
                                            setActiveImage(
                                                index
                                            )
                                        }
                                    >

                                        <img
                                            src={image}
                                            alt={
                                                `Package ${index + 1}`
                                            }
                                        />

                                        <span>
                                            {String(
                                                index + 1
                                            ).padStart(
                                                2,
                                                "0"
                                            )}
                                        </span>

                                    </button>

                                )
                            )}

                        </div>

                    )}

                </div>

            </section>


            {/* =================================================
                INTRO
            ================================================= */}

            <section className="package-intro">

                <div className="intro-left">

                    <div className="intro-eyebrow">

                        <span></span>

                        {packageData.category}

                    </div>


                    <h2>

                        Escape the ordinary.
                        <br />

                        <em>
                            Experience more.
                        </em>

                    </h2>


                    <p className="intro-description">

                        {packageData.description}

                    </p>


                    <div className="quick-details">

                        <div className="quick-detail">

                            <div className="quick-icon">
                                <FiCalendar />
                            </div>

                            <div>

                                <small>
                                    DURATION
                                </small>

                                <strong>
                                    {packageData.duration_days}
                                    {" "}Days
                                </strong>

                                <span>
                                    {packageData.duration_nights}
                                    {" "}Nights
                                </span>

                            </div>

                        </div>


                        <div className="quick-detail">

                            <div className="quick-icon">
                                <FiStar />
                            </div>

                            <div>

                                <small>
                                    HOTEL RATING
                                </small>

                                <strong>
                                    {
                                        packageData.hotel_rating ||
                                        "4.5"
                                    }
                                </strong>

                                <span>
                                    Guest experience
                                </span>

                            </div>

                        </div>


                        <div className="quick-detail">

                            <div className="quick-icon">
                                <FiMapPin />
                            </div>

                            <div>

                                <small>
                                    DESTINATION
                                </small>

                                <strong>
                                    {
                                        packageData.destination
                                    }
                                </strong>

                                <span>
                                    Your next escape
                                </span>

                            </div>

                        </div>

                    </div>

                </div>


                {/* BOOKING CARD */}

                <aside className="booking-card">

                    <div className="booking-top">

                        <span>
                            STARTING FROM
                        </span>


                        <button
                            className={
                                wishlist
                                    ? "save-button saved"
                                    : "save-button"
                            }
                            onClick={
                                toggleWishlist
                            }
                        >

                            <FiHeart />

                            <span>
                                {
                                    wishlist
                                        ? "Saved"
                                        : "Save"
                                }
                            </span>

                        </button>

                    </div>


                    <div className="booking-price">

                        <span>
                            ₹
                        </span>

                        {
                            Number(
                                packageData.price
                            ).toLocaleString(
                                "en-IN"
                            )
                        }

                    </div>


                    <p className="booking-note">

                        Per person · Taxes and fees
                        may apply

                    </p>


                    <div className="booking-divider"></div>


                    <div className="booking-summary">

                        <div>

                            <FiClock />

                            <span>
                                {
                                    packageData.duration_days
                                } Days
                            </span>

                        </div>


                        <div>

                            <FiMoon />

                            <span>
                                {
                                    packageData.duration_nights
                                } Nights
                            </span>

                        </div>

                    </div>


                    {/* <button
                        className="book-now-button"
                        onClick={
                            handleBooking
                        }
                    >

                        Book this journey

                        <FiArrowRight />

                    </button> */}
                    <button className="book-now-button"
    onClick={() => 
        navigate(
            `/booking/package/${packageData.package_code}`
        )
    }
>
    Book this journey
</button>


                    <p className="secure-note">

                        <FiCheck />

                        Free cancellation policy may apply

                    </p>

                </aside>

            </section>


            {/* =================================================
                EXPERIENCE
            ================================================= */}

            <section className="experience-section">

                <div className="section-heading">

                    <span>
                        THE EXPERIENCE
                    </span>

                    <h2>

                        Everything you need
                        <br />

                        for an unforgettable escape.

                    </h2>

                </div>


                <div className="experience-grid">


                    <div className="experience-card">

                        <div className="experience-card-icon">
                            <FiCompass />
                        </div>

                        <span>
                            01
                        </span>

                        <h3>
                            Activities
                        </h3>


                        {activities.length > 0 ? (

                            <ul>

                                {activities
                                    .slice(0, 6)
                                    .map(
                                        (item, index) => (

                                            <li key={index}>

                                                <FiCheck />

                                                {item}

                                            </li>

                                        )
                                    )}

                            </ul>

                        ) : (

                            <p>
                                Curated experiences await you.
                            </p>

                        )}

                    </div>


                    <div className="experience-card">

                        <div className="experience-card-icon">
                            <FiCamera />
                        </div>

                        <span>
                            02
                        </span>

                        <h3>
                            Places to visit
                        </h3>


                        {places.length > 0 ? (

                            <ul>

                                {places
                                    .slice(0, 6)
                                    .map(
                                        (item, index) => (

                                            <li key={index}>

                                                <FiCheck />

                                                {item}

                                            </li>

                                        )
                                    )}

                            </ul>

                        ) : (

                            <p>
                                Discover remarkable places.
                            </p>

                        )}

                    </div>


                    <div className="experience-card">

                        <div className="experience-card-icon">
                            <FiCoffee />
                        </div>

                        <span>
                            03
                        </span>

                        <h3>
                            Local flavours
                        </h3>


                        {foods.length > 0 ? (

                            <ul>

                                {foods
                                    .slice(0, 6)
                                    .map(
                                        (item, index) => (

                                            <li key={index}>

                                                <FiCheck />

                                                {item}

                                            </li>

                                        )
                                    )}

                            </ul>

                        ) : (

                            <p>
                                Taste the destination.
                            </p>

                        )}

                    </div>


                    <div className="experience-card">

                        <div className="experience-card-icon">
                            <FiTruck />
                        </div>

                        <span>
                            04
                        </span>

                        <h3>
                            Getting around
                        </h3>


                        {transport.length > 0 ? (

                            <ul>

                                {transport
                                    .slice(0, 6)
                                    .map(
                                        (item, index) => (

                                            <li key={index}>

                                                <FiCheck />

                                                {item}

                                            </li>

                                        )
                                    )}

                            </ul>

                        ) : (

                            <p>
                                Comfortable transportation.
                            </p>

                        )}

                    </div>

                </div>

            </section>


            {/* =================================================
                HOTEL
            ================================================= */}

            <section className="stay-section">
                <div className="stay-image">

                    {packageData.hotel_image ? (
                        <img
                            src={packageData.hotel_image}
                            alt={packageData.hotel_name || "Hotel"}
                        />
                    ) : (
                        <div className="no-image">
                            Hotel image not available
                        </div>
                    )}


                    <div className="stay-image-overlay"></div>


                    <div className="stay-floating">

                        <FiHome />

                        <span>
                            YOUR STAY
                        </span>

                    </div>

                </div>


                <div className="stay-content">

                    <span className="section-small-title">
                        WHERE YOU'LL STAY
                    </span>


                    <h2>

                        {
                            packageData.hotel_name ||
                            "Comfortable accommodation"
                        }

                    </h2>


                    <div className="hotel-rating">

                        <div className="stars">

                            <FiStar />
                            <FiStar />
                            <FiStar />
                            <FiStar />
                            <FiStar />

                        </div>


                        <strong>

                            {
                                packageData.hotel_rating ||
                                "4.5"
                            }

                        </strong>

                        <span>
                            hotel rating
                        </span>

                    </div>


                    {packageData.room_type && (

                        <div className="room-type">

                            <FiHome />

                            <div>

                                <small>
                                    ROOM TYPE
                                </small>

                                <strong>
                                    {
                                        packageData.room_type
                                    }
                                </strong>

                            </div>

                        </div>

                    )}


                    {facilities.length > 0 && (

                        <div className="facilities">

                            <h3>
                                Hotel facilities
                            </h3>


                            <div className="facility-list">

                                {facilities.map(
                                    (item, index) => (

                                        <span key={index}>

                                            <FiCheck />

                                            {item}

                                        </span>

                                    )
                                )}

                            </div>

                        </div>

                    )}

                </div>

            </section>


            {/* =================================================
                MEALS + TRANSPORT
            ================================================= */}

            <section className="travel-info-section">

                <div className="section-heading centered">

                    <span>
                        GOOD TO KNOW
                    </span>

                    <h2>

                        The details that make
                        <br />

                        the journey smoother.

                    </h2>

                </div>


                <div className="travel-info-grid">


                    <div className="travel-info-card">

                        <div className="travel-info-icon">
                            <FiCoffee />
                        </div>


                        <div>

                            <span>
                                MEALS
                            </span>

                            <h3>
                                What's included
                            </h3>


                            {meals.length > 0 ? (

                                <ul>

                                    {meals.map(
                                        (item, index) => (

                                            <li key={index}>

                                                <FiCheck />

                                                {item}

                                            </li>

                                        )
                                    )}

                                </ul>

                            ) : (

                                <p>
                                    Meal information will
                                    be provided with booking.
                                </p>

                            )}

                        </div>

                    </div>


                    <div className="travel-info-card">

                        <div className="travel-info-icon">
                            <FiTruck />
                        </div>


                        <div>

                            <span>
                                TRANSPORTATION
                            </span>

                            <h3>
                                Getting there
                            </h3>


                            {transport.length > 0 ? (

                                <ul>

                                    {transport.map(
                                        (item, index) => (

                                            <li key={index}>

                                                <FiCheck />

                                                {item}

                                            </li>

                                        )
                                    )}

                                </ul>

                            ) : (

                                <p>
                                    Transportation information
                                    will be provided.
                                </p>

                            )}

                        </div>

                    </div>

                </div>

            </section>


            {/* =================================================
                ITINERARY
            ================================================= */}

            {itinerary.length > 0 && (

                <section className="itinerary-section">

                    <div className="itinerary-intro">

                        <span>
                            YOUR JOURNEY
                        </span>

                        <h2>

                            Every day has
                            <br />

                            a story to tell.

                        </h2>

                        <p>

                            Follow a thoughtfully planned
                            itinerary designed to help you
                            experience the best of your
                            destination.

                        </p>

                    </div>


                    <div className="itinerary-list">

                        {itinerary.map(
                            (item, index) => (

                                <div
                                    className={
                                        openDay === index
                                            ? "itinerary-item open"
                                            : "itinerary-item"
                                    }
                                    key={index}
                                >

                                    <button
                                        className="itinerary-button"
                                        onClick={() =>
                                            setOpenDay(
                                                openDay === index
                                                    ? -1
                                                    : index
                                            )
                                        }
                                    >

                                        <div className="day-number">

                                            {String(
                                                index + 1
                                            ).padStart(
                                                2,
                                                "0"
                                            )}

                                        </div>


                                        <div className="day-content">

                                            <span>
                                                DAY{" "}
                                                {index + 1}
                                            </span>

                                            <h3>

                                                {
                                                    item
                                                        .split(":")[0]
                                                        .trim()
                                                }

                                            </h3>

                                        </div>


                                        <FiChevronDown />

                                    </button>


                                    <div className="itinerary-description">

                                        <p>
                                            {item}
                                        </p>

                                    </div>

                                </div>

                            )
                        )}

                    </div>

                </section>

            )}


            {/* =================================================
                MEMORIES
            ================================================= */}

            {images.length > 1 && (

                <section className="memories-section">

                    <div className="memories-heading">

                        <span>
                            TAKE A CLOSER LOOK
                        </span>

                        <h2>
                            Imagine yourself here.
                        </h2>

                    </div>


                    <div className="memories-grid">

                        {images.map(
                            (image, index) => (

                                <button
                                    key={index}
                                    className={
                                        `memory-image memory-${index + 1}`
                                    }
                                    onClick={() =>
                                        setActiveImage(
                                            index
                                        )
                                    }
                                >

                                    <img
                                        src={image}
                                        alt={
                                            `${packageData.package_name} ${index + 1}`
                                        }
                                    />

                                    <div>

                                        <span>
                                            {String(
                                                index + 1
                                            ).padStart(
                                                2,
                                                "0"
                                            )}
                                        </span>

                                    </div>

                                </button>

                            )
                        )}

                    </div>

                </section>

            )}


            {/* =================================================
                FINAL CTA
            ================================================= */}

            <section className="details-cta">

                <div className="cta-background">

                    {images[0] && (

                        <img
                            src={images[0]}
                            alt=""
                        />

                    )}

                </div>


                <div className="cta-overlay"></div>


                <div className="details-cta-content">

                    <span>
                        YOUR NEXT STORY STARTS HERE
                    </span>

                    <h2>

                        Ready to make
                        <br />

                        this journey yours?

                    </h2>

                    <p>

                        {packageData.package_name}
                        {" "}·{" "}
                        {packageData.duration_days}
                        {" "}Days

                    </p>


                    <button
                        className="cta-book-button"
                        onClick={
                            handleBooking
                        }
                    >

                        Book this journey

                        <FiArrowRight />

                    </button>

                </div>

            </section>


            {/* =================================================
                FOOTER
            ================================================= */}

          <Footer />

        </div>

    );

}

export default PackageDetails;