import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import Header from "../components/Header";
import Footer from "../components/Footer";
import {
    FiArrowLeft,
    FiArrowRight,
    FiCalendar,
    FiCheck,
    FiClock,
    FiHeart,
    FiCompass,
    FiMapPin,
    FiTruck,
    FiUser,
} from "react-icons/fi";

import "./DestinationDetails.css";

// import logo from "./logo.jpeg";


function DestinationDetails() {

    const { slug } = useParams();
    const navigate = useNavigate();

    const [destination, setDestination] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [darkMode, setDarkMode] = useState(false);
    const [activeImage, setActiveImage] = useState(0);
    const [liked, setLiked] = useState(false);


    // =========================================================
    // FETCH DESTINATION
    // =========================================================

    useEffect(() => {

        const fetchDestination = async () => {

            try {

                setLoading(true);
                setError("");

                const response = await fetch(
                    `http://localhost:5000/api/destinations/${slug}`
                );

                if (!response.ok) {
                    throw new Error("Destination not found");
                }

                const data = await response.json();

                const destinationData =
                    Array.isArray(data)
                        ? data[0]
                        : data;

                if (!destinationData) {
                    throw new Error("Destination not found");
                }

                setDestination(destinationData);

            } catch (err) {

                console.error(
                    "Destination Details Error:",
                    err
                );

                setError(
                    "Unable to load destination details."
                );

            } finally {

                setLoading(false);

            }

        };

        fetchDestination();

    }, [slug]);


    // =========================================================
    // LOADING
    // =========================================================

    if (loading) {

        return (
            <div
                className={
                    darkMode
                        ? "destination-page dark-theme"
                        : "destination-page light-theme"
                }
            >
                <div className="destination-loading">

                    <div className="loading-spinner"></div>

                    <h2>
                        Discovering {slug}...
                    </h2>

                    <p>
                        Preparing your destination guide.
                    </p>

                </div>
            </div>
        );

    }


    // =========================================================
    // ERROR
    // =========================================================

    if (error || !destination) {

        return (

            <div className="destination-page light-theme">

                <div className="destination-error">

                    <div className="error-icon">
                        ⚠
                    </div>

                    <h2>
                        Destination Not Found
                    </h2>

                    <p>
                        We couldn't find the destination
                        you're looking for.
                    </p>

                    <button
                        onClick={() => navigate("/explore")}
                    >
                        <FiArrowLeft />
                        Back to Explore
                    </button>

                </div>

            </div>

        );

    }


    // =========================================================
    // BASIC DATA
    // =========================================================

    const name =
        destination.name || "Destination";

    const city =
        destination.city || "";

    const country =
        destination.country || "";

    const description =
        destination.description ||
        "Discover an unforgettable travel experience.";


    // =========================================================
    // BEST TIME
    // =========================================================

    const bestTime =
        destination.best_time ||
        destination.bestTime ||
        "Throughout the year";


    // =========================================================
    // PRICE
    // =========================================================

    const rawPrice =
        destination.starting_price ??
        destination.startingPrice ??
        destination.price ??
        0;

    const numericPrice =
        Number(
            String(rawPrice).replace(/,/g, "")
        );

    const formattedPrice =
        Number.isFinite(numericPrice)
            ? numericPrice.toLocaleString("en-IN")
            : "On Request";


    // =========================================================
    // TYPES
    // =========================================================

    const typeArray =
        Array.isArray(destination.type)
            ? destination.type
            : String(destination.type || "")
                .split(",")
                .map(item => item.trim())
                .filter(Boolean);


    // =========================================================
    // TRANSPORTATION
    // =========================================================

    const transportationArray =
        Array.isArray(destination.transportation)
            ? destination.transportation
            : String(
                destination.transportation || ""
            )
                .split(",")
                .map(item => item.trim())
                .filter(Boolean);


    // =========================================================
    // PLACES TO VISIT
    // =========================================================

    const placesArray =
        Array.isArray(destination.places_to_visit)
            ? destination.places_to_visit
            : Array.isArray(destination.placesToVisit)
                ? destination.placesToVisit
                : String(
                    destination.places_to_visit ||
                    destination.placesToVisit ||
                    ""
                )
                    .split(",")
                    .map(item => item.trim())
                    .filter(Boolean);


    // =========================================================
    // DESTINATION IMAGES
    // =========================================================

    const allImages = [
        destination.image1,
        destination.image2,
        destination.image3,
        destination.image4,
        destination.image5,
        destination.image6
    ].filter(
        image =>
            image &&
            String(image).trim() !== ""
    );


    // If backend currently only has 4 images,
    // the page will still work.

    if (allImages.length === 0) {

        allImages.push(
            "/explore_img/default.jpg"
        );

    }


    // =========================================================
    // GALLERY
    // EXACTLY 5 IMAGES
    // =========================================================

    const galleryImages =
        allImages.slice(0, 6);


    // =========================================================
    // PLACE IMAGES
    //
    // Uses image1-image6 from your destination table.
    // If fewer images exist, it safely cycles through
    // the available images.
    // =========================================================

    const getPlaceImage = (index) => {

        if (allImages.length === 0) {
            return "/explore_img/default.jpg";
        }

        return allImages[
            index % allImages.length
        ];

    };


    // =========================================================
    // PACKAGE
    // =========================================================

    const packageAvailable =
        destination.packageAvailable ||
        destination.package_available ||
        false;


    // =========================================================
    // BOOK NOW
    // =========================================================
const handleBookNow = () => {

    navigate(
        `/booking/${destination.slug}`
    );

};

    // =========================================================
    // IMAGE NAVIGATION
    // =========================================================

    const nextImage = () => {

        setActiveImage(
            prev =>
                (prev + 1) %
                galleryImages.length
        );

    };


    const previousImage = () => {

        setActiveImage(
            prev =>
                (
                    prev -
                    1 +
                    galleryImages.length
                ) %
                galleryImages.length
        );

    };


    // =========================================================
    // WISHLIST
    // =========================================================

    const toggleWishlist = () => {

        setLiked(prev => !prev);

    };


    // =========================================================
    // PAGE
    // =========================================================

    return (

        <div
            className={
                darkMode
                    ? "destination-page dark-theme"
                    : "destination-page light-theme"
            }
        >

            {/* =================================================
                HEADER
            ================================================= */}

            <Header
  darkMode={darkMode}
  setDarkMode={setDarkMode}
  
/>

            {/* =================================================
                BREADCRUMB
            ================================================= */}

            <div className="destination-breadcrumb">

                <div className="destination-container">

                    <Link to="/">
                        Home
                    </Link>

                    <span>/</span>

                    <Link to="/explore">
                        Explore
                    </Link>

                    <span>/</span>

                    <strong>
                        {name}
                    </strong>

                </div>

            </div>


            {/* =================================================
                HERO
            ================================================= */}

            <section className="destination-hero">

                <img
                    src={galleryImages[activeImage]}
                    alt={name}
                    className="destination-hero-image"
                />

                <div className="destination-hero-overlay"></div>


                <div className="destination-container destination-hero-content">

                    <div className="destination-hero-info">

                        <div className="destination-location-label">

                            <FiMapPin />

                            {city}

                            {city && country
                                ? ", "
                                : ""}

                            {country}

                        </div>


                        <h1>
                            {name}
                        </h1>


                        <p>
                            {description}
                        </p>


                        <div className="destination-hero-tags">

                            {typeArray
                                .slice(0, 4)
                                .map(
                                    (type, index) => (

                                        <span key={index}>
                                            {type}
                                        </span>

                                    )
                                )}

                        </div>

                    </div>


                    <div className="destination-hero-price">

                        <span>
                            Starting from
                        </span>

                        <strong>
                            ₹{formattedPrice}
                        </strong>

                        <small>
                            per person
                        </small>

                    </div>

                </div>


                {galleryImages.length > 1 && (

                    <>

                        <button
                            className="image-arrow image-arrow-left"
                            onClick={previousImage}
                            aria-label="Previous image"
                        >
                            <FiArrowLeft />
                        </button>

                        <button
                            className="image-arrow image-arrow-right"
                            onClick={nextImage}
                            aria-label="Next image"
                        >
                            <FiArrowRight />
                        </button>

                    </>

                )}

            </section>


            {/* =================================================
                GALLERY
            ================================================= */}

            <section className="destination-gallery-section">

                <div className="destination-container">

                    <div className="gallery-heading">

                        <div>

                            <span>
                                EXPLORE
                            </span>

                            <h2>
                                {name} Gallery
                            </h2>

                        </div>

                        <p>
                            Take a closer look at your
                            next adventure.
                        </p>

                    </div>


                    <div className="destination-gallery">

                        {galleryImages.map(
                            (image, index) => (

                                <button
                                    key={index}
                                    className={
                                        activeImage === index
                                            ? "gallery-item gallery-active"
                                            : "gallery-item"
                                    }
                                    onClick={() =>
                                        setActiveImage(index)
                                    }
                                >

                                    <img
                                        src={image}
                                        alt={
                                            `${name} ${index + 1}`
                                        }
                                    />

                                    <span>
                                        {String(
                                            index + 1
                                        ).padStart(2, "0")}
                                    </span>

                                </button>

                            )
                        )}

                    </div>

                </div>

            </section>


            {/* =================================================
                MAIN CONTENT + SIDEBAR
            ================================================= */}

            <main className="destination-main">

                <div className="destination-container destination-layout">


                    {/* =================================================
                        MAIN CONTENT
                    ================================================= */}

                    <div className="destination-content-column">


                        {/* =================================================
                            ABOUT
                        ================================================= */}

                        <section className="detail-section">

                            <div className="section-label">

                                <span>
                                    01
                                </span>

                                ABOUT THE DESTINATION

                            </div>

                            <h2>
                                Discover {name}
                            </h2>

                            <p className="large-description">
                                {description}
                            </p>

                            <p>
                                Whether you're looking for
                                relaxation, adventure,
                                culture or unforgettable
                                experiences, {name} offers
                                something special for every
                                kind of traveller.
                            </p>

                        </section>


                        {/* =================================================
                            QUICK INFORMATION
                        ================================================= */}

                        <section className="quick-info-section">

                            <div className="info-card">

                                <div className="info-icon">
                                    <FiCalendar />
                                </div>

                                <div>

                                    <span>
                                        Best Time
                                    </span>

                                    <strong>
                                        {bestTime}
                                    </strong>

                                </div>

                            </div>


                            <div className="info-card">

                                <div className="info-icon">
                                    <FiMapPin />
                                </div>

                                <div>

                                    <span>
                                        Location
                                    </span>

                                    <strong>
                                        {city}
                                        {city && country
                                            ? ", "
                                            : ""}
                                        {country}
                                    </strong>

                                </div>

                            </div>


                            <div className="info-card">

                                <div className="info-icon">
                                    <FiCompass />
                                </div>

                                <div>

                                    <span>
                                        Experience
                                    </span>

                                    <strong>
                                        {typeArray[0] ||
                                            "Travel"}
                                    </strong>

                                </div>

                            </div>

                        </section>


                        {/* =================================================
                            EXPERIENCES
                        ================================================= */}

                        {typeArray.length > 0 && (

                            <section className="detail-section">

                                <div className="section-label">

                                    <span>
                                        02
                                    </span>

                                    EXPERIENCES

                                </div>

                                <h2>
                                    What {name} is known for
                                </h2>

                                <div className="experience-grid">

                                    {typeArray.map(
                                        (type, index) => (

                                            <div
                                                className="experience-card"
                                                key={index}
                                            >

                                                <div className="experience-number">
                                                    {String(
                                                        index + 1
                                                    ).padStart(
                                                        2,
                                                        "0"
                                                    )}
                                                </div>

                                                <FiCheck />

                                                <h3>
                                                    {type}
                                                </h3>

                                                <p>
                                                    Experience the
                                                    best of {name}
                                                    through this
                                                    unforgettable
                                                    experience.
                                                </p>

                                            </div>

                                        )
                                    )}

                                </div>

                            </section>

                        )}


                        {/* =================================================
                            PLACES TO VISIT
                        ================================================= */}

                        {placesArray.length > 0 && (

                            <section className="detail-section places-section">

                                <div className="section-label">

                                    <span>
                                        03
                                    </span>

                                    PLACES TO VISIT

                                </div>

                                <div className="places-heading-row">

                                    <div>

                                        <h2>
                                            Must-visit places in {name}
                                        </h2>

                                        <p>
                                            Explore the most memorable
                                            attractions and experiences
                                            waiting for you.
                                        </p>

                                    </div>

                                    <div className="places-count">
                                        {placesArray.length}
                                        {" "}
                                        places
                                    </div>

                                </div>


                                <div className="places-list">

                                    {placesArray.map(
                                        (place, index) => (

                                            <div
                                                className="place-item"
                                                key={index}
                                            >

                                                <img
                                                    src={getPlaceImage(index)}
                                                    alt={place}
                                                />


                                                <div className="place-overlay"></div>


                                                <div className="place-number">
                                                    {String(
                                                        index + 1
                                                    ).padStart(
                                                        2,
                                                        "0"
                                                    )}
                                                </div>


                                                <div className="place-icon">
                                                    <FiMapPin />
                                                </div>


                                                <div className="place-name">

                                                    <h3>
                                                        {place}
                                                    </h3>

                                                    <span>
                                                        {name}, {country}
                                                    </span>

                                                </div>

                                            </div>

                                        )
                                    )}

                                </div>

                            </section>

                        )}

                    </div>


                    {/* =================================================
                        SIDEBAR
                    ================================================= */}

                    <aside className="destination-sidebar">


                        {/* =================================================
                            BOOKING CARD
                        ================================================= */}

                        <div className="booking-card">

                            <div className="booking-card-top">

                                <span>
                                    START YOUR JOURNEY
                                </span>

                                <button
                                    className={
                                        liked
                                            ? "heart-btn heart-active"
                                            : "heart-btn"
                                    }
                                    onClick={toggleWishlist}
                                    aria-label="Add to wishlist"
                                >

                                    <FiHeart
                                        className={
                                            liked
                                                ? "wishlist-icon liked"
                                                : "wishlist-icon"
                                        }
                                        fill={
                                            liked
                                                ? "currentColor"
                                                : "none"
                                        }
                                    />

                                </button>

                            </div>


                            <h3>
                                Explore {name}
                            </h3>


                            <p>
                                Create unforgettable memories
                                with an amazing journey to {name}.
                            </p>


                            <div className="booking-price">

                                <span>
                                    Starting from
                                </span>

                                <strong>
                                    ₹{formattedPrice}
                                </strong>

                                <small>
                                    per person
                                </small>

                            </div>


                            <button
   className="book-now-btn"
    onClick={() =>
        navigate(`/booking/${destination.slug}`)
    }
>
    Book Your Journey
    <FiArrowRight />
</button>


                            <div className="booking-note">

                                <FiCheck />

                                No hidden charges

                            </div>

                            <div className="booking-note">

                                <FiCheck />

                                Flexible travel options

                            </div>

                            <div className="booking-note">

                                <FiCheck />

                                Trusted travel experience

                            </div>

                        </div>


                        {/* =================================================
                            BEST TIME
                        ================================================= */}

                        <div className="sidebar-card">

                            <div className="sidebar-card-icon">
                                <FiClock />
                            </div>

                            <div>

                                <span>
                                    BEST TIME TO VISIT
                                </span>

                                <h4>
                                    {bestTime}
                                </h4>

                            </div>

                        </div>


                        {/* =================================================
                            LOCATION
                        ================================================= */}

                        <div className="sidebar-card">

                            <div className="sidebar-card-icon">
                                <FiMapPin />
                            </div>

                            <div>

                                <span>
                                    DESTINATION
                                </span>

                                <h4>
                                    {city}
                                    {city && country
                                        ? ", "
                                        : ""}
                                    {country}
                                </h4>

                            </div>

                        </div>


                        {/* =================================================
                            TRANSPORTATION
                        ================================================= */}

                        {transportationArray.length > 0 && (

                            <div className="sidebar-transport-card">

                                <div className="sidebar-transport-heading">

                                    <div>

                                        <span>
                                            GETTING THERE
                                        </span>

                                        <h3>
                                            Transportation
                                        </h3>

                                    </div>

                                    <div className="transport-heading-icon">
                                        <FiTruck />
                                    </div>

                                </div>


                                <p className="transport-intro">
                                    Choose the most convenient way
                                    to reach {city || name}.
                                </p>


                                <div className="sidebar-transport-list">

                                    {transportationArray.map(
                                        (transport, index) => (

                                            <div
                                                className="sidebar-transport-item"
                                                key={index}
                                            >

                                                <div className="transport-small-icon">

                                                    <FiTruck />

                                                </div>

                                                <div>

                                                    <strong>
                                                        {transport}
                                                    </strong>

                                                    <span>
                                                        Convenient travel
                                                        option
                                                    </span>

                                                </div>

                                            </div>

                                        )
                                    )}

                                </div>

                            </div>

                        )}


                        {/* =================================================
                            PACKAGE STATUS
                        ================================================= */}

                        <div
                            className={
                                packageAvailable
                                    ? "package-status package-available"
                                    : "package-status"
                            }
                        >

                            <div className="package-status-icon">

                                {packageAvailable
                                    ? <FiCheck />
                                    : <FiCompass />
                                }

                            </div>

                            <div>

                                <span>
                                    PACKAGE STATUS
                                </span>

                                <strong>
                                    {packageAvailable
                                        ? "Package Available"
                                        : "Explore Custom Options"}
                                </strong>

                            </div>

                        </div>

                    </aside>

                </div>

            </main>


            {/* =================================================
                CTA
            ================================================= */}

            <section className="destination-cta">

                <div className="destination-container">

                    <div className="cta-content">

                        <span>
                            YOUR NEXT ADVENTURE AWAITS
                        </span>

                        <h2>
                            Ready to explore {name}?
                        </h2>

                        <p>
                            Pack your bags and let AVIORA
                            Travels turn your travel dreams
                            into unforgettable memories.
                        </p>


                        <div className="cta-buttons">

                            <button
                                onClick={handleBookNow}
                                className="cta-primary"
                            >

                                Book Your Trip

                                <FiArrowRight />

                            </button>


                            <button
                                onClick={() =>
                                    navigate("/explore")
                                }
                                className="cta-secondary"
                            >

                                <FiArrowLeft />

                                Explore More

                            </button>

                        </div>

                    </div>

                </div>

            </section>


            {/* =================================================
                FOOTER
            ================================================= */}

           
            <Footer />

        </div>

    );

}


export default DestinationDetails;