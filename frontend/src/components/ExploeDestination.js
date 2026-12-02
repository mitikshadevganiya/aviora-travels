import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import { getDestinations } from "./Deastination.js";

import "./Travel.css";

function ExploreDestination({ darkMode, setDarkMode }) {

    const [search, setSearch] = useState("");

    const [category, setCategory] = useState("All");

    const [destinations, setDestinations] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const navigate = useNavigate();


    // =====================================================
    // LOAD ALL DESTINATIONS
    // =====================================================

    useEffect(() => {

        const loadDestinations = async () => {

            try {

                setLoading(true);
                setError("");

                const data = await getDestinations();

                console.log("DESTINATIONS:", data);

                setDestinations(
                    Array.isArray(data)
                        ? data
                        : []
                );

            } catch (err) {

                console.error(
                    "Destination API Error:",
                    err
                );

                setError(
                    "Unable to load destinations."
                );

            } finally {

                setLoading(false);

            }

        };

        loadDestinations();

    }, []);


    // =====================================================
    // CONVERT DATABASE TYPE STRING INTO ARRAY
    // =====================================================

    const getTypes = (destination) => {

        if (Array.isArray(destination.type)) {
            return destination.type;
        }

        if (typeof destination.type === "string") {

            return destination.type
                .split(",")
                .map(type => type.trim());

        }

        return [];

    };


    // =====================================================
    // SEARCH + CATEGORY FILTER
    // =====================================================

    const filteredDestinations =
        destinations.filter((destination) => {

            const searchText =
                search.toLowerCase().trim();


            const searchableText = [

                destination.name || "",

                destination.city || "",

                destination.country || "",

                destination.description || "",

                destination.best_time || "",

                destination.bestTime || "",

                destination.type || ""

            ]
                .join(" ")
                .toLowerCase();


            const matchesSearch =
                searchText === "" ||
                searchableText.includes(searchText);


            const destinationTypes =
                getTypes(destination);


            const matchesCategory =
                category === "All" ||
                destinationTypes.some(
                    type =>
                        type.toLowerCase() ===
                        category.toLowerCase()
                );


            return (
                matchesSearch &&
                matchesCategory
            );

        });


    // =====================================================
    // CATEGORY
    // =====================================================

    const handleCategory = (item) => {

        setCategory(item);
        setSearch("");

    };


    // =====================================================
    // RESET
    // =====================================================

    const resetFilters = () => {

        setSearch("");
        setCategory("All");

    };


    // =====================================================
    // OPEN DESTINATION DETAIL PAGE
    // =====================================================

    const openDestination = (slug) => {

        navigate(`/destination/${slug}`);

    };


    // =====================================================
    // LOADING SCREEN
    // =====================================================

    if (loading) {

        return (

            <div
                className={
                    darkMode
                        ? "dark-theme"
                        : "light-theme"
                }
            >

                <div className="loading-screen">

                    <div className="loading-spinner"></div>

                    <h2>
                        Discovering destinations...
                    </h2>

                    <p>
                        Please wait a moment.
                    </p>

                </div>

            </div>

        );

    }


    // =====================================================
    // PAGE
    // =====================================================

    return (

        <div
            className={
                darkMode
                    ? "dark-theme"
                    : "light-theme"
            }
        >

 <Header
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      
      />


            {/* =================================================
                HERO
            ================================================= */}

            <section className="explore-hero">

                <div>

                    <p>
                        ✦ EXPLORE THE WORLD
                    </p>

                    <h1>

                        Find Your{" "}

                        <span>
                            Perfect Destination
                        </span>

                    </h1>

                    <small>
                        Search by destination, city,
                        season, interest or experience.
                    </small>

                </div>

            </section>


            {/* =================================================
                SEARCH
            ================================================= */}

            <section className="explore-search">

                <div className="search-wrapper">

                    <span>
                        🔍
                    </span>

                    <input
                        type="text"
                        placeholder='Try "Goa", "winter", "historical"...'
                        value={search}
                        onChange={(e) =>
                            setSearch(e.target.value)
                        }
                    />


                    {search && (

                        <button
                            type="button"
                            onClick={() =>
                                setSearch("")
                            }
                        >
                            ×
                        </button>

                    )}

                </div>


                {/* QUICK SEARCH */}

                <div className="quick-search">

                    <span>
                        Popular:
                    </span>


                    <button
                        type="button"
                        onClick={() => {
                            setSearch("winter");
                            setCategory("All");
                        }}
                    >
                        ❄ Winter
                    </button>


                    <button
                        type="button"
                        onClick={() => {
                            setSearch("summer");
                            setCategory("All");
                        }}
                    >
                        ☀ Summer
                    </button>


                    <button
                        type="button"
                        onClick={() => {
                            setSearch("historical");
                            setCategory("All");
                        }}
                    >
                        🏛 Historical
                    </button>


                    <button
                        type="button"
                        onClick={() => {
                            setSearch("religious");
                            setCategory("All");
                        }}
                    >
                        🛕 Religious
                    </button>


                    <button
                        type="button"
                        onClick={() => {
                            setSearch("beach");
                            setCategory("All");
                        }}
                    >
                        🏖 Beach
                    </button>


                    <button
                        type="button"
                        onClick={() => {
                            setSearch("mountains");
                            setCategory("All");
                        }}
                    >
                        ⛰ Mountains
                    </button>

                </div>

            </section>


            {/* =================================================
                CATEGORIES
            ================================================= */}

            <section className="destination-categories">

                {[
                    "All",
                    "Beach",
                    "Mountains",
                    "Historical",
                    "Religious",
                    "Adventure",
                    "Summer",
                    "Winter"
                ].map((item) => (

                    <button
                        type="button"
                        key={item}

                        className={
                            category === item
                                ? "category-active"
                                : ""
                        }

                        onClick={() =>
                            handleCategory(item)
                        }
                    >

                        {item}

                    </button>

                ))}

            </section>


            {/* =================================================
                ERROR
            ================================================= */}

            {error && (

                <div className="api-error">

                    <h3>
                        ⚠ {error}
                    </h3>

                    <p>
                        Make sure your backend is running
                        on port 5000.
                    </p>

                </div>

            )}


            {/* =================================================
                RESULTS HEADING
            ================================================= */}

            <section className="results-heading">

                <div>

                    <p>
                        DISCOVER THE WORLD
                    </p>

                    <h2>

                        {search

                            ? `Results for "${search}"`

                            : category !== "All"

                                ? `${category} Destinations`

                                : "Explore Destinations"

                        }

                    </h2>

                </div>


                <span>

                    {filteredDestinations.length}
                    {" "}
                    places found

                </span>

            </section>


            {/* =================================================
                DESTINATION CARDS
            ================================================= */}

            <section className="destination-grid">

                {filteredDestinations.map(
                    (destination) => {

                        const image =
                            destination.image1 ||
                            destination.image ||
                            destination.images?.[0];


                        const price =
                            destination.starting_price ||
                            destination.price ||
                            0;


                        return (

                            <div
                                className="destination-card"
                                key={destination.destination_id}

                                onClick={() =>
                                    openDestination(
                                        destination.slug
                                    )
                                }
                            >

                                {/* IMAGE */}

                                <div className="destination-image">

                                    <img
                                        src={image}
                                        alt={destination.name}
                                    />


                                    <div className="destination-overlay">

                                        <span>
                                            {destination.country}
                                        </span>

                                        <h3>
                                            {destination.name}
                                        </h3>

                                    </div>

                                </div>


                                {/* CARD CONTENT */}

                                <div className="destination-content">

                                    <div className="location">

                                        📍{" "}

                                        {destination.city}

                                        {destination.city &&
                                            ", "}

                                        {destination.country}

                                    </div>


                                    <p>
                                        {destination.description}
                                    </p>


                                    <div className="card-footer">

                                        <div>

                                            <small>
                                                Starting from
                                            </small>

                                            <strong>

                                                ₹
                                                {Number(
                                                    price
                                                ).toLocaleString(
                                                    "en-IN"
                                                )}

                                            </strong>

                                        </div>


                                        <button
                                            type="button"

                                            onClick={(e) => {

                                                e.stopPropagation();

                                                openDestination(
                                                    destination.slug
                                                );

                                            }}
                                        >

                                            Explore →

                                        </button>

                                    </div>

                                </div>

                            </div>

                        );

                    }
                )}

            </section>


            {/* =================================================
                NO RESULTS
            ================================================= */}

            {filteredDestinations.length === 0 &&
                !error && (

                    <div className="no-results">

                        <div>
                            🔎
                        </div>

                        <h3>
                            No destination found
                        </h3>

                        <p>
                            Try searching for another
                            city or travel experience.
                        </p>

                        <button
                            type="button"
                            onClick={resetFilters}
                        >
                            Show All Destinations
                        </button>

                    </div>

                )}


            {/* =================================================
                FOOTER
            ================================================= */}

          <Footer />
        </div>

    );

}


export default ExploreDestination;