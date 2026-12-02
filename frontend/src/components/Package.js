import React, { useEffect, useMemo, useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
    Link
} from "react-router-dom";


import {
    FiSearch,
    FiHeart,
    FiMapPin,
    FiCalendar,
    FiArrowRight,
    FiStar,
    FiMoon,
    FiSun
} from "react-icons/fi";

import "./Package.css";


function Package() {

    // =====================================================
    // STATES
    // =====================================================

    const [packages, setPackages] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [search, setSearch] = useState("");

    const [category, setCategory] = useState("All");

    const [darkMode, setDarkMode] = useState(false);

    const [wishlist, setWishlist] = useState([]);


    // =====================================================
    // GET PACKAGES
    // =====================================================

    useEffect(() => {

        fetch("http://localhost:5000/api/packages")

            .then((response) => {

                if (!response.ok) {
                    throw new Error("Could not load packages");
                }

                return response.json();

            })

            .then((data) => {

                setPackages(data);

                setLoading(false);

            })

            .catch((error) => {

                console.log(error);

                setError(
                    "Unable to load travel packages."
                );

                setLoading(false);

            });

    }, []);


    // =====================================================
    // LOAD WISHLIST
    // =====================================================

    useEffect(() => {

        const savedWishlist =
            JSON.parse(
                localStorage.getItem(
                    "avioraWishlist"
                )
            ) || [];

        setWishlist(savedWishlist);

    }, []);


    // =====================================================
    // CATEGORIES
    // =====================================================

    const categories = useMemo(() => {

        const uniqueCategories = [

            ...new Set(


                

                packages
                    .map(
                        (item) => item.category
                    )
                    .filter(Boolean)

            )

        ];

        return [
            "All",
            ...uniqueCategories
        ];

    }, [packages]);


    // =====================================================
    // FILTER
    // =====================================================

    const filteredPackages = useMemo(() => {

        return packages.filter((item) => {

            const searchText =
                search
                    .toLowerCase()
                    .trim();

            const matchesSearch =

                item.package_name
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                item.destination
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                item.category
                    ?.toLowerCase()
                    .includes(searchText)

                ||

                item.description
                    ?.toLowerCase()
                    .includes(searchText);


            const matchesCategory =
                category === "All" ||
                item.category === category;


            return (
                matchesSearch &&
                matchesCategory
            );

        });

    }, [
        packages,
        search,
        category
    ]);


    // =====================================================
    // FEATURED PACKAGE
    // =====================================================

    const featuredPackage =

        packages.find(
            (item) =>
                Number(item.is_featured) === 1
        ) || packages[0];


    // =====================================================
    // WISHLIST
    // =====================================================

    const toggleWishlist = (packageId) => {

        let updatedWishlist;


        if (wishlist.includes(packageId)) {

            updatedWishlist =
                wishlist.filter(
                    (id) =>
                        id !== packageId
                );

        } else {

            updatedWishlist = [
                ...wishlist,
                packageId
            ];

        }


        setWishlist(updatedWishlist);


        localStorage.setItem(
            "avioraWishlist",
            JSON.stringify(updatedWishlist)
        );

    };


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div
                className={
                    darkMode
                        ? "package-page package-dark"
                        : "package-page"
                }
            >

                <div className="package-loader">

                    <div className="loader-circle"></div>

                    <h2>
                        Preparing your journey...
                    </h2>

                    <p>
                        Discovering beautiful places for you.
                    </p>

                </div>

            </div>

        );

    }


    // =====================================================
    // ERROR
    // =====================================================

    if (error) {

        return (

            <div className="package-error">

                <h2>
                    Something went wrong
                </h2>

                <p>
                    {error}
                </p>

                <button
                    onClick={() =>
                        window.location.reload()
                    }
                >
                    Try Again
                </button>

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
                    ? "package-page dark-theme"
                    : "package-page light-theme"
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
                HERO
            ================================================= */}

            <section className="package-hero">

                <div className="hero-background"></div>

                <div className="hero-overlay"></div>


                <div className="hero-content">

                    <span className="hero-small-title">
                        CURATED JOURNEYS
                    </span>


                    <h1>

                        Your next
                        <br />

                        <span>
                            unforgettable    
                        </span>

                        Journey.

                    </h1>


                    <p>

                        Handpicked travel experiences,
                        beautiful destinations and
                        unforgettable memories —
                        all waiting for you.

                    </p>


                    <a
                        href="#discover-packages"
                        className="hero-explore-button"
                    >

                        <span>
                            Explore Packages
                        </span>

                        <FiArrowRight />

                    </a>

                </div>


                <div className="hero-floating-card">

                    <FiMapPin />

                    <div>

                        <strong>
                            {packages.length}
                        </strong>

                        <span>
                            curated packages
                        </span>

                    </div>

                </div>


                <div className="hero-scroll">

                    <span>
                        SCROLL TO EXPLORE
                    </span>

                    <div></div>

                </div>

            </section>


            {/* =================================================
                DISCOVER
            ================================================= */}

            <section
                className="package-discover"
                id="discover-packages"
            >

                <div className="discover-heading">

                    <span>
                        FIND YOUR ESCAPE
                    </span>

                    <h2>
                        Where will you go next?
                    </h2>

                    <p>
                        Search by destination,
                        experience or travel style.
                    </p>

                </div>


                <div className="package-search-box">

                    <FiSearch />

                    <input
                        type="text"
                        placeholder="Search Goa, Kashmir, honeymoon, adventure..."
                        value={search}
                        onChange={(e) =>
                            setSearch(
                                e.target.value
                            )
                        }
                    />

                    {search && (

                        <button
                            onClick={() =>
                                setSearch("")
                            }
                        >
                            ×
                        </button>

                    )}

                </div>


                <div className="category-list">

                    {categories.map(
                        (item) => (

                            <button
                                key={item}
                                className={
                                    category === item
                                        ? "category active"
                                        : "category"
                                }
                                onClick={() =>
                                    setCategory(item)
                                }
                            >

                                {item}

                            </button>

                        )
                    )}

                </div>

            </section>


            {/* =================================================
                FEATURED
            ================================================= */}

            {featuredPackage && (

                <section className="featured-section">

                    <div className="featured-label">

                        <FiStar />

                        <span>
                            FEATURED EXPERIENCE
                        </span>

                    </div>


                    <div className="featured-package">

                        <div className="featured-image">

                            <img
                                src={featuredPackage.image1}
                                alt={
                                    featuredPackage.package_name
                                }
                            />

                            <div className="featured-image-overlay"></div>

                            <div className="featured-location">

                                <FiMapPin />

                                {
                                    featuredPackage.destination
                                }

                            </div>

                        </div>


                        <div className="featured-content">

                            <span className="featured-category">

                                {
                                    featuredPackage.category
                                }

                            </span>


                            <h2>

                                {
                                    featuredPackage.package_name
                                }

                            </h2>


                            <p>

                                {
                                    featuredPackage.description
                                }

                            </p>


                            <div className="featured-details">

                                <div>

                                    <FiCalendar />

                                    <span>

                                        {
                                            featuredPackage.duration_days
                                        }
                                        {" "}Days /
                                        {" "}
                                        {
                                            featuredPackage.duration_nights
                                        }
                                        {" "}Nights

                                    </span>

                                </div>


                                <div>

                                    <FiStar />

                                    <span>

                                        {
                                            featuredPackage.hotel_rating ||
                                            "4.5"
                                        }

                                        {" "}Hotel Rating

                                    </span>

                                </div>

                            </div>


                            <div className="featured-bottom">

                                <div>

                                    <small>
                                        Starting from
                                    </small>

                                    <strong>

                                        ₹
                                        {
                                            Number(
                                                featuredPackage.price
                                            ).toLocaleString(
                                                "en-IN"
                                            )
                                        }

                                    </strong>

                                </div>


                                <Link
                                    to={
                                        `/package/${featuredPackage.package_code}`
                                    }
                                    className="featured-button"
                                >

                                    <span>
                                        View Experience
                                    </span>

                                    <FiArrowRight />

                                </Link>

                            </div>

                        </div>

                    </div>

                </section>

            )}


            {/* =================================================
                ALL PACKAGES
            ================================================= */}

            <section className="all-packages">

                <div className="packages-heading">

                    <div>

                        <span>
                            EXPLORE
                        </span>

                        <h2>
                            Journeys made for you
                        </h2>

                    </div>


                    <p>

                        Showing{" "}
                        <strong>
                            {filteredPackages.length}
                        </strong>{" "}
                        experiences

                    </p>

                </div>


                {filteredPackages.length === 0 ? (

                    <div className="no-packages">

                        <FiSearch />

                        <h3>
                            No journeys found
                        </h3>

                        <p>
                            Try another destination
                            or travel style.
                        </p>

                    </div>

                ) : (

                    <div className="package-grid">

                        {filteredPackages.map(
                            (item, index) => (

                                <article
                                    className="package-card"
                                    key={
                                        item.package_id
                                    }
                                >

                                    <div className="card-image">

                                        <img
                                            src={
                                                item.image1
                                            }
                                            alt={
                                                item.package_name
                                            }
                                        />

                                        <div className="card-image-overlay"></div>


                                        <span className="card-number">

                                            {String(
                                                index + 1
                                            ).padStart(
                                                2,
                                                "0"
                                            )}

                                        </span>


                                        <button
                                            type="button"
                                            className={
                                                wishlist.includes(
                                                    item.package_id
                                                )
                                                    ? "wishlist-button saved"
                                                    : "wishlist-button"
                                            }
                                            onClick={() =>
                                                toggleWishlist(
                                                    item.package_id
                                                )
                                            }
                                        >

                                            <FiHeart />

                                        </button>


                                        <span className="card-category">

                                            {
                                                item.category
                                            }

                                        </span>

                                    </div>


                                    <div className="card-content">

                                        <div className="card-location">

                                            <FiMapPin />

                                            {
                                                item.destination
                                            }

                                        </div>


                                        <h3>

                                            {
                                                item.package_name
                                            }

                                        </h3>


                                        <p>

                                            {
                                                item.description
                                                    ?.length > 105
                                                    ? item.description.substring(
                                                        0,
                                                        105
                                                    ) + "..."
                                                    : item.description
                                            }

                                        </p>


                                        <div className="card-info">

                                            <span>

                                                <FiCalendar />

                                                {
                                                    item.duration_days
                                                }
                                                D /
                                                {
                                                    item.duration_nights
                                                }
                                                N

                                            </span>


                                            <span>

                                                <FiStar />

                                                {
                                                    item.hotel_rating ||
                                                    "4.5"
                                                }

                                            </span>

                                        </div>


                                        <div className="card-footer">

                                            <div>

                                                <small>
                                                    From
                                                </small>

                                                <strong>

                                                    ₹
                                                    {
                                                        Number(
                                                            item.price
                                                        ).toLocaleString(
                                                            "en-IN"
                                                        )
                                                    }

                                                </strong>

                                            </div>


                                            <Link
                                                to={
                                                    `/package/${item.package_code}`
                                                }
                                                className="card-button"
                                            >

                                                <span>
                                                    Explore
                                                </span>

                                                <FiArrowRight />

                                            </Link>

                                        </div>

                                    </div>

                                </article>

                            )
                        )}

                    </div>

                )}

            </section>


            {/* =================================================
                CTA
            ================================================= */}

            <section className="package-cta">

                <div className="cta-content">

                    <span>
                        DON'T JUST TRAVEL
                    </span>

                    <h2>

                        Collect moments,
                        <br />

                        not miles.

                    </h2>

                    <p>

                        Your next story is waiting
                        somewhere in the world.

                    </p>


                    <a
                        href="#discover-packages"
                        className="cta-button"
                    >

                        <span>
                            Find My Journey
                        </span>

                        <FiArrowRight />

                    </a>

                </div>

            </section>


            {/* =================================================
                FOOTER
            ================================================= */}

           <Footer />

        </div>

    );

}


export default Package;