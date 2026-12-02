import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";
import {
  FiArrowLeft,
  FiArrowRight,
  FiCalendar,
  FiCheck,
  FiHeart,
  FiMapPin,
  FiMoon,
  FiSun,
  FiUser,
  FiUsers,
  FiMail,
  FiPhone,
  FiMessageSquare,
  FiClock,
  FiX,
  FiAlertCircle,
  FiMenu,
  FiHome,
  FiMap,
  FiBriefcase,
  FiLogOut
} from "react-icons/fi";

import booknowhero from "./bookbg.jpg";
import "./BookNow.css";

export default function BookNow() {

  const { slug, packageCode } = useParams();

  const navigate = useNavigate();
  

  // =====================================================
  // STATES
  // =====================================================

  const [destination, setDestination] = useState(null);
  const [packageData, setPackageData] = useState(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const [liked, setLiked] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [bookingLoading, setBookingLoading] = useState(false);
  const [bookingMessage, setBookingMessage] = useState("");

  // =====================================================
  // FORM
  // =====================================================

  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    phone: "",
    travel_date: "",
    number_of_people: 1,
    special_request: ""
  });

  // =====================================================
  // GET LOGGED-IN USER
  // =====================================================

  const getLoggedInUser = () => {

    try {

      const storedUser = localStorage.getItem("user");

      if (storedUser) {
        return JSON.parse(storedUser);
      }

    } catch (error) {
      console.error("USER STORAGE ERROR:", error);
    }

    return null;
  };


  // =====================================================
  // GET USER ID
  // =====================================================

  const getUserId = () => {

    const user = getLoggedInUser();

    if (!user) return null;

    return Number(
      user.user_id ||
      user.id ||
      null
    );
  };


  // =====================================================
  // LOAD USER DATA
  // =====================================================

  useEffect(() => {

    const user = getLoggedInUser();

    if (!user) return;

    const fullName =
      user.full_name ||
      `${user.fname || ""} ${user.lname || ""}`.trim() ||
      user.name ||
      "";

    setFormData(prev => ({
      ...prev,
      full_name: fullName,
      email: user.email || "",
      phone: user.phone || user.Phoneno || ""
    }));

  }, []);


  // =====================================================
  // LOAD PACKAGE / DESTINATION
  // =====================================================

  useEffect(() => {

    const loadBookingData = async () => {

      try {

        setLoading(true);
        setError("");

        // ===============================================
        // PACKAGE BOOKING
        // ===============================================

        if (packageCode) {

          const response = await fetch(
            `http://localhost:5000/api/packages/${packageCode}`
          );

          const result = await response.json();

          if (!response.ok) {
            throw new Error(
              result.message || "Package not found"
            );
          }

          // IMPORTANT: YOUR API RETURNS result.package
          const pkg =
            result.package ||
            result.data ||
            result;

          if (!pkg || !pkg.package_id) {
            throw new Error("Package information is invalid");
          }

          setPackageData(pkg);


          // LOAD DESTINATION

          if (pkg.destination_id) {

            const destinationResponse = await fetch(
              `http://localhost:5000/api/destinations/id/${pkg.destination_id}`
            );

            if (destinationResponse.ok) {

              const destinationResult =
                await destinationResponse.json();

              setDestination(destinationResult);

            }

          }

          return;
        }


        // ===============================================
        // DESTINATION BOOKING
        // ===============================================

        if (slug) {

          const destinationResponse = await fetch(
            `http://localhost:5000/api/destinations/${slug}`
          );

          const destinationResult =
            await destinationResponse.json();

          if (!destinationResponse.ok) {

            throw new Error(
              destinationResult.message ||
              "Destination not found"
            );

          }

          const destinationData =
            destinationResult.data ||
            destinationResult;

          setDestination(destinationData);


          // =============================================
          // LOAD PACKAGES
          // =============================================

          if (destinationData.destination_id) {

            const packageResponse = await fetch(
              `http://localhost:5000/api/packages/destination/${destinationData.destination_id}`
            );

            const packageResult =
              await packageResponse.json();

            if (!packageResponse.ok) {

              throw new Error(
                packageResult.message ||
                "Unable to load packages"
              );

            }

            // IMPORTANT: YOUR API RETURNS result.data
            const packages =
              packageResult.data ||
              packageResult.packages ||
              [];

            if (!Array.isArray(packages)) {
              throw new Error("Invalid package data");
            }

            if (packages.length === 0) {

              setPackageData(null);
              return;

            }


            // FEATURED PACKAGE

            let selectedPackage =
              packages.find(
                item => Number(item.is_featured) === 1
              );


            // ACTIVE PACKAGE

            if (!selectedPackage) {

              selectedPackage =
                packages.find(
                  item => Number(item.is_active) === 1
                );

            }


            // FIRST PACKAGE

            if (!selectedPackage) {
              selectedPackage = packages[0];
            }

            setPackageData(selectedPackage);

          }

          return;
        }


        throw new Error(
          "No destination or package selected"
        );

      } catch (error) {

        console.error("BOOKING LOAD ERROR:", error);

        setError(
          error.message ||
          "Unable to load booking information."
        );

      } finally {

        setLoading(false);

      }

    };

    loadBookingData();

  }, [slug, packageCode]);


  // =====================================================
  // CHECK IF ALREADY IN WISHLIST
  // =====================================================

  useEffect(() => {

    const checkWishlist = async () => {

      const userId = getUserId();

      if (!userId || !packageData?.package_id) {
        return;
      }

      try {

        const response = await fetch(
          `http://localhost:5000/api/wishlist/${userId}`
        );

        const result = await response.json();

        if (response.ok && result.success) {

          const exists = result.data.some(
            item =>
              Number(item.package_id) ===
              Number(packageData.package_id)
          );

          setLiked(exists);

        }

      } catch (error) {

        console.error(
          "CHECK WISHLIST ERROR:",
          error
        );

      }

    };

    checkWishlist();

  }, [packageData]);


  // =====================================================
  // INPUT CHANGE
  // =====================================================

  const handleChange = (event) => {

    const { name, value } = event.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

  };


  // =====================================================
  // PRICE
  // =====================================================

  const pricePerPerson = Number(
    packageData?.price ||
    destination?.starting_price ||
    destination?.price ||
    0
  );

  const numberOfPeople = Math.max(
    1,
    Number(formData.number_of_people) || 1
  );

  const totalAmount =
    pricePerPerson * numberOfPeople;


  // =====================================================
  // IMAGE
  // =====================================================

  const getMainImage = () => {

    return (
      packageData?.image1 ||
      destination?.image1 ||
      booknowhero
    );

  };


  // =====================================================
  // DESTINATION NAME
  // =====================================================

  const destinationName =
    destination?.name ||
    destination?.destination_name ||
    packageData?.destination_name ||
    "Your Destination";


  const location = [

    destination?.city ||
    packageData?.city,

    destination?.country ||
    packageData?.country

  ].filter(Boolean).join(", ");


const packageName =
  packageData?.package_name ||
  `${destinationName} Journey`;


  // =====================================================
  // WISHLIST
  // =====================================================

  const toggleWishlist = async () => {

    const userId = getUserId();

    if (!userId) {

      alert("Please login first.");

      navigate("/login");

      return;
    }


    if (!packageData?.package_id) {

      alert(
        "No package is available for wishlist."
      );

      return;
    }


    try {

      setWishlistLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/wishlist/toggle",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({

            user_id: userId,

            package_id:
              Number(packageData.package_id)

          })
        }
      );


      const result =
        await response.json();


      if (!response.ok) {

        throw new Error(
          result.message ||
          "Wishlist operation failed"
        );

      }


      setLiked(result.liked);


    } catch (error) {

      console.error(
        "WISHLIST ERROR:",
        error
      );

      alert(
        error.message ||
        "Unable to update wishlist."
      );

    } finally {

      setWishlistLoading(false);

    }

  };


  // =====================================================
  // CONTINUE BOOKING
  // =====================================================
// =====================================================
// CONTINUE BOOKING
// =====================================================

const handleBooking = (event) => {

  event.preventDefault();

  setBookingMessage("");

  const userId = getUserId();

  if (!userId) {

    alert("Please login before booking.");

    navigate("/login");

    return;

  }


  // Package OR Destination must exist

  if (
    !packageData?.package_id &&
    !destination?.destination_id
  ) {

    alert("Destination information is not available.");

    return;

  }


  if (!formData.full_name.trim()) {

    alert("Please enter your full name.");

    return;

  }


  if (!formData.email.trim()) {

    alert("Please enter your email.");

    return;

  }


  if (!formData.phone.trim()) {

    alert("Please enter your phone number.");

    return;

  }


  if (!formData.travel_date) {

    alert("Please select your travel date.");

    return;

  }


  setShowConfirmModal(true);

}; 
 
// =====================================================
// CONFIRM BOOKING
// =====================================================

const confirmBooking = async () => {

  const userId = getUserId();

  if (!userId) {

    navigate("/login");

    return;

  }

  try {

    setBookingLoading(true);

    const bookingData = {

      user_id: userId,

      package_id:
        packageData?.package_id
          ? Number(packageData.package_id)
          : null,

      destination_id:
        destination?.destination_id
          ? Number(destination.destination_id)
          : null,

      travel_date:
        formData.travel_date,

      number_of_people:
        numberOfPeople,

      total_amount:
        totalAmount,

      full_name:
        formData.full_name,

      email:
        formData.email,

      phone:
        formData.phone,

      special_request:
        formData.special_request,

      // PAYMENT IS NOT DONE YET
      booking_status:
        "Pending",

      payment_status:
        "Pending"

    };


    console.log(
      "SENDING BOOKING:",
      bookingData
    );


    const response = await fetch(

      "http://localhost:5000/api/bookings",

      {

        method: "POST",

        headers: {
          "Content-Type":
            "application/json"
        },

        body:
          JSON.stringify(bookingData)

      }

    );


    const result =
      await response.json();


    if (!response.ok) {

      throw new Error(

        result.message ||
        "Booking failed"

      );

    }


    console.log(
      "BOOKING CREATED:",
      result
    );


    // ===============================================
    // GET BOOKING ID FROM RESPONSE
    // ===============================================

    const createdBookingId =

      result.booking_id ||

      result.id ||

      result.booking?.booking_id ||

      result.booking?.id ||

      result.data?.booking_id ||

      result.data?.id;


    if (!createdBookingId) {

      throw new Error(
        "Booking was created but booking ID was not returned."
      );

    }


    // ===============================================
    // PAYMENT DATA
    // ===============================================

    const paymentBookingData = {

      booking_id:
        createdBookingId,

      booking_number:

        result.booking_number ||

        result.booking?.booking_number ||

        result.data?.booking_number ||

        `#${createdBookingId}`,


      package_name:

        packageData?.package_name ||

        packageName,


      destination:

        destinationName ||

        packageData?.destination_name ||

        packageData?.city,


      travel_date:

        formData.travel_date,


      number_of_people:

        numberOfPeople,


      total_amount:

        totalAmount

    };


    // ===============================================
    // SAVE FOR PAGE REFRESH
    // ===============================================

    sessionStorage.setItem(

      "aviora_payment_booking",

      JSON.stringify(
        paymentBookingData
      )

    );


    // ===============================================
    // CLOSE MODAL
    // ===============================================

    setShowConfirmModal(false);


    // ===============================================
    // GO TO PAYMENT
    // ===============================================

    navigate(

      "/payment",

      {

        state:
          paymentBookingData

      }

    );


  } catch (error) {

    console.error(
      "BOOKING ERROR:",
      error
    );


    setBookingMessage(

      error.message ||
      "Unable to create booking."

    );


  } finally {

    setBookingLoading(false);

  }

};
  // =====================================================
  // LOGOUT
  // =====================================================

  const handleLogout = () => {

    localStorage.removeItem("user");

    navigate("/");

  };


  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {

    return (

      <div className="booking-loading-page">

        <div className="booking-spinner"></div>

        <h2>Preparing your journey...</h2>

        <p>
          Loading your travel information
        </p>

      </div>

    );

  }


  // =====================================================
  // ERROR
  // =====================================================

  if (error) {

    return (

      <div className="booking-error-page">

        <FiAlertCircle />

        <h2>Unable to Load Booking</h2>

        <p>{error}</p>

        <button onClick={() => navigate(-1)}>

          <FiArrowLeft />

          Go Back

        </button>

      </div>

    );

  }


  return (

    
   <div
  className={
    darkMode
      ? "booknow-page dark-theme"
      : "booknow-page light-theme"
  }
>


<Header
    darkMode={darkMode}
    setDarkMode={setDarkMode}
/>      {/* ============================================= */}
      {/* HERO */}
      {/* ============================================= */}

      <section className="booking-hero">

        <div className="booking-hero-content">

          <div className="booking-breadcrumb">

            <FiMapPin />

            {location || "Explore the world"}

          </div>


          <h1>
            Plan Your Perfect
            <span> Journey</span>
          </h1>


          <p>

            Complete your travel details and get
            ready for an unforgettable experience.

          </p>

        </div>

      </section>


      {/* ============================================= */}
      {/* MAIN */}
      {/* ============================================= */}

      <main className="booking-content">


        <div className="booking-container">


          <div className="booking-layout">


            {/* ======================================= */}
            {/* LEFT */}
            {/* ======================================= */}

            <section className="booking-left">


              {/* TRIP CARD */}

              <div className="trip-card">

                <div className="trip-image">

                  <img
                    src={getMainImage()}
                    alt={destinationName}
                  />

                </div>


                <div className="trip-info">

                  <span>
                    YOUR SELECTED TRIP
                  </span>

                  <h2>
                    {packageName}
                  </h2>


                  <div className="trip-details">

                    <p>

                      <FiMapPin />

                      {location}

                    </p>


                    {packageData?.duration_days && (

                      <p>

                        <FiClock />

                        {packageData.duration_days} Days

                        {packageData.duration_nights
                          ? ` / ${packageData.duration_nights} Nights`
                          : ""
                        }

                      </p>

                    )}

                  </div>

                </div>
{packageData?.package_id && (

  <button
    type="button"
    className={
      liked
        ? "wishlist-main-btn saved"
        : "wishlist-main-btn"
    }
    onClick={toggleWishlist}
    disabled={wishlistLoading}
  >

    <FiHeart
      fill={
        liked
          ? "currentColor"
          : "none"
      }
    />

    {wishlistLoading
      ? "Updating..."
      : liked
        ? "Saved to Wishlist"
        : "Add to Wishlist"
    }

  </button>

)}
              </div>


              {/* FORM */}

              <form
                className="booking-form-card"
                onSubmit={handleBooking}
              >


                <div className="form-heading">

                  <div className="form-icon">

                    <FiUser />

                  </div>

                  <div>

                    <h2>
                      Traveler Information
                    </h2>

                    <p>
                      Tell us about your journey
                    </p>

                  </div>

                </div>


                <div className="booking-form-grid">


                  <div className="booking-field">

                    <label>
                      Full Name
                    </label>

                    <div className="booking-input">

                      <FiUser />

                      <input
                        type="text"
                        name="full_name"
                        value={formData.full_name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                      />

                    </div>

                  </div>


                  <div className="booking-field">

                    <label>
                      Email Address
                    </label>

                    <div className="booking-input">

                      <FiMail />

                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                      />

                    </div>

                  </div>


                  <div className="booking-field">

                    <label>
                      Phone Number
                    </label>

                    <div className="booking-input">

                      <FiPhone />

                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter phone number"
                      />

                    </div>

                  </div>


                  <div className="booking-field">

                    <label>
                      Travelers
                    </label>

                    <div className="booking-input">

                      <FiUsers />

                      <input
                        type="number"
                        name="number_of_people"
                        min="1"
                        max="50"
                        value={
                          formData.number_of_people
                        }
                        onChange={handleChange}
                      />

                    </div>

                  </div>

                </div>


                <div className="booking-field full-field">

                  <label>
                    Travel Date
                  </label>

                  <div className="booking-input">

                    <FiCalendar />

                    <input
                      type="date"
                      name="travel_date"
                      min={
                        new Date()
                          .toISOString()
                          .split("T")[0]
                      }
                      value={formData.travel_date}
                      onChange={handleChange}
                    />

                  </div>

                </div>


                <div className="booking-field full-field">

                  <label>
                    Special Request
                  </label>

                  <div className="booking-textarea">

                    <FiMessageSquare />

                    <textarea
                      name="special_request"
                      rows="5"
                      value={
                        formData.special_request
                      }
                      onChange={handleChange}
                      placeholder="Tell us if you have any special requirements..."
                    />

                  </div>

                </div>


                {bookingMessage && (

                  <div className="booking-success-message">

                    <FiCheck />

                    {bookingMessage}

                  </div>

                )}


                <button
                  type="submit"
                  className="continue-booking-btn"
                >

                  Continue to Confirmation

                  <FiArrowRight />

                </button>

              </form>

            </section>


            {/* ======================================= */}
            {/* RIGHT */}
            {/* ======================================= */}

            <aside className="booking-right">


              <div className="booking-summary">


                <div className="summary-top">

                  <span>
                    BOOKING SUMMARY
                  </span>

                  <div className="summary-check">

                    <FiCheck />

                  </div>

                </div>


                <h2>
                  {destinationName}
                </h2>


                <p className="summary-package-name">

                  {packageName}

                </p>


                <div className="summary-location">

                  <FiMapPin />

                  {location}

                </div>


                <div className="summary-line"></div>


                <div className="price-row">

                  <span>
                    Price per traveler
                  </span>

                  <strong>
                    ₹{pricePerPerson.toLocaleString("en-IN")}
                  </strong>

                </div>


                <div className="price-row">

                  <span>
                    Travelers
                  </span>

                  <strong>
                    {numberOfPeople}
                  </strong>

                </div>


                <div className="summary-line"></div>


                <div className="total-row">

                  <span>
                    Total Amount
                  </span>

                  <strong>
                    ₹{totalAmount.toLocaleString("en-IN")}
                  </strong>

                </div>


                <div className="summary-benefits">

                  <p>
                    <FiCheck />
                    No hidden charges
                  </p>

                  <p>
                    <FiCheck />
                    Secure booking
                  </p>

                  <p>
                    <FiCheck />
                    Trusted travel experience
                  </p>

                </div>

              </div>

                
              <button
                type="button"
                className={
                  liked
                    ? "wishlist-main-btn saved"
                    : "wishlist-main-btn"
                }
                onClick={toggleWishlist}
                disabled={wishlistLoading}
              >

                <FiHeart
                  fill={
                    liked
                      ? "currentColor"
                      : "none"
                  }
                />

                {wishlistLoading
                  ? "Updating..."
                  : liked
                    ? "Saved to Wishlist"
                    : "Add to Wishlist"
                }

              </button>


              <Link
                to="/profile"
                className="profile-history-link"
              >

                <FiUser />

                View My Travel History

                <FiArrowRight />

              </Link>

            </aside>

          </div>

        </div>

      </main>


      {/* ============================================= */}
      {/* FOOTER */}
      {/* ============================================= */}

      <Footer />
      {/* ============================================= */}
      {/* CONFIRMATION MODAL */}
      {/* ============================================= */}

      {showConfirmModal && (

        <div
          className="confirmation-overlay"
          onClick={() => {

            if (!bookingLoading) {
              setShowConfirmModal(false);
            }

          }}
        >

          <div
            className="confirmation-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >


            <button
              className="confirmation-close"
              onClick={() =>
                setShowConfirmModal(false)
              }
              disabled={bookingLoading}
            >

              <FiX />

            </button>


            <div className="confirmation-icon">

              <FiAlertCircle />

            </div>


            <h2>
              Confirm Your Journey
            </h2>


            <p className="confirmation-text">

              Please check your travel details
              before confirming your booking.

            </p>


            <div className="confirmation-details">


              <div>

                <span>Destination</span>

                <strong>
                  {destinationName}
                </strong>

              </div>


              <div>

                <span>Package</span>

                <strong>
                  {packageName}
                </strong>

              </div>


              <div>

                <span>Travel Date</span>

                <strong>
                  {formData.travel_date}
                </strong>

              </div>


              <div>

                <span>Travelers</span>

                <strong>
                  {numberOfPeople} People
                </strong>

              </div>


              <div className="confirmation-total">

                <span>Total Amount</span>

                <strong>
                  ₹{totalAmount.toLocaleString("en-IN")}
                </strong>

              </div>

            </div>


            <div className="confirmation-actions">


              <button
                className="confirmation-cancel"
                onClick={() =>
                  setShowConfirmModal(false)
                }
                disabled={bookingLoading}
              >

                Cancel

              </button>


              <button
                className="confirmation-submit"
                onClick={confirmBooking}
                disabled={bookingLoading}
              >

                {bookingLoading
                  ? "Confirming..."
                  : "Confirm Booking"
                }

                {!bookingLoading && (
                  <FiCheck />
                )}

              </button>

            </div>

          </div>

        </div>

      )}
      ```jsx
{/* ============================================= */}
{/* BOOKING SUCCESS MODAL */}
{/* ============================================= */}

{showSuccessModal && (

  <div className="success-overlay">

    <div className="success-modal">

      <div className="success-check-circle">

        <FiCheck />

      </div>


      <h2>Booking Confirmed!</h2>


      <p>

        Your journey has been successfully confirmed.

      </p>


      <div className="success-booking-details">

        <div>

          <span>Destination</span>

          <strong>{destinationName}</strong>

        </div>


        <div>

          <span>Package</span>

          <strong>{packageName}</strong>

        </div>


        <div>

          <span>Travel Date</span>

          <strong>{formData.travel_date}</strong>

        </div>

      </div>


      <button
        className="success-done-btn"
        onClick={() => {

          setShowSuccessModal(false);

          navigate("/profile");

        }}
      >

        <FiCheck />

        View My Bookings

      </button>


      <button
        className="success-home-btn"
        onClick={() => {

          setShowSuccessModal(false);

          navigate("/");

        }}
      >

        Go to Home

      </button>

    </div>

  </div>

)}



    </div>

  );

}