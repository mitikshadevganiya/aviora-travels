import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

import {
  FiArrowLeft,
  FiCheck,
  FiCreditCard,
  FiLock,
  FiSmartphone,
  FiDollarSign,
  FiShield,
  FiAlertCircle,
  FiX,
  FiLoader,
  FiHome,
  FiMapPin,
  FiCalendar,
  FiUsers,
  FiClock
} from "react-icons/fi";

import logo from "./logo.jpeg";

import "./Payment.css";

export default function Payment() {

  const navigate = useNavigate();
  const location = useLocation();

  // =====================================================
  // STATES
  // =====================================================

  const [bookingData, setBookingData] = useState(null);

  const [paymentMethod, setPaymentMethod] =
    useState("card");

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [showSuccess, setShowSuccess] =
    useState(false);

  const [showPendingSuccess, setShowPendingSuccess] =
    useState(false);

  // =====================================================
  // CARD DATA
  // =====================================================

  const [cardData, setCardData] =
    useState({
      card_name: "",
      card_number: "",
      expiry: "",
      cvv: ""
    });

  // =====================================================
  // LOAD BOOKING DATA
  // =====================================================

  useEffect(() => {

    let data = location.state;

    // ===============================================
    // LOAD FROM SESSION STORAGE IF PAGE REFRESHED
    // ===============================================

    if (!data) {

      try {

        const storedData =
          sessionStorage.getItem(
            "aviora_payment_booking"
          );

        if (storedData) {

          data = JSON.parse(storedData);

        }

      } catch (storageError) {

        console.error(
          "PAYMENT STORAGE ERROR:",
          storageError
        );

      }

    }

    // ===============================================
    // VALIDATE BOOKING
    // ===============================================

    if (!data || !(data.booking_id || data.id)) {

      setError(
        "Booking information was not found."
      );

      return;

    }

    setBookingData(data);

  }, [location.state]);


  // =====================================================
  // GET BOOKING ID
  // =====================================================

  const bookingId =
    bookingData?.booking_id ||
    bookingData?.id;


  // =====================================================
  // CARD INPUT CHANGE
  // =====================================================

  const handleCardChange = (event) => {

    const { name, value } = event.target;

    let updatedValue = value;

    // ===============================================
    // CARD NUMBER
    // ===============================================

    if (name === "card_number") {

      updatedValue = value
        .replace(/\D/g, "")
        .slice(0, 16)
        .replace(/(.{4})/g, "$1 ")
        .trim();

    }

    // ===============================================
    // EXPIRY
    // ===============================================

    if (name === "expiry") {

      updatedValue = value
        .replace(/\D/g, "")
        .slice(0, 4);

      if (updatedValue.length >= 3) {

        updatedValue =
          `${updatedValue.slice(0, 2)}/${updatedValue.slice(2)}`;

      }

    }

    // ===============================================
    // CVV
    // ===============================================

    if (name === "cvv") {

      updatedValue = value
        .replace(/\D/g, "")
        .slice(0, 3);

    }

    setCardData((previous) => ({
      ...previous,
      [name]: updatedValue
    }));

  };


  // =====================================================
  // VALIDATE PAYMENT
  // =====================================================

  const validatePayment = () => {

    if (paymentMethod === "card") {

      if (!cardData.card_name.trim()) {

        setError(
          "Please enter the card holder name."
        );

        return false;

      }

      const cardNumber =
        cardData.card_number.replace(/\s/g, "");

      if (cardNumber.length !== 16) {

        setError(
          "Please enter a valid 16-digit card number."
        );

        return false;

      }

      if (cardData.expiry.length !== 5) {

        setError(
          "Please enter a valid expiry date."
        );

        return false;

      }

      if (cardData.cvv.length !== 3) {

        setError(
          "Please enter a valid CVV."
        );

        return false;

      }

    }

    return true;

  };


  // =====================================================
  // PAY NOW
  // =====================================================

  const handlePayment = async () => {

    setError("");

    if (!bookingId) {

      setError("Booking ID is missing.");

      return;

    }

    if (!validatePayment()) {

      return;

    }

    try {

      setLoading(true);

      let methodName = "Card";

      if (paymentMethod === "upi") {

        methodName = "UPI";

      }

      if (paymentMethod === "bank") {

        methodName = "Bank Transfer";

      }

      // ===============================================
      // COMPLETE PAYMENT
      // ===============================================

      const response = await fetch(

        `http://localhost:5000/api/bookings/${bookingId}/payment`,

        {

          method: "PATCH",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({

            payment_status: "Paid",

            booking_status: "Confirmed",

            payment_method: methodName

          })

        }

      );

      const result = await response.json();

      console.log(
        "PAYMENT RESPONSE:",
        result
      );

      if (!response.ok) {

        throw new Error(
          result.message ||
          "Payment failed."
        );

      }

      // ===============================================
      // UPDATE LOCAL BOOKING DATA
      // ===============================================

      const updatedBooking = {

        ...bookingData,

        payment_status: "Paid",

        booking_status: "Confirmed",

        payment_method: methodName

      };

      sessionStorage.setItem(

        "aviora_payment_booking",

        JSON.stringify(updatedBooking)

      );

      setBookingData(updatedBooking);

      setShowSuccess(true);

    } catch (paymentError) {

      console.error(
        "PAYMENT ERROR:",
        paymentError
      );

      setError(

        paymentError.message ||
        "Unable to complete payment."

      );

    } finally {

      setLoading(false);

    }

  };


  // =====================================================
  // PAY LATER / PENDING PAYMENT
  // =====================================================

  const handlePendingPayment = async () => {

    setError("");

    if (!bookingId) {

      setError(
        "Booking ID is missing."
      );

      return;

    }

    try {

      setLoading(true);

      let methodName = "Pay Later";

      // ===============================================
      // CREATE PENDING PAYMENT
      // ===============================================

      const response = await fetch(

        `http://localhost:5000/api/bookings/${bookingId}/payment/pending`,

        {

          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({

            payment_method: methodName

          })

        }

      );

      const result = await response.json();

      console.log(
        "PENDING PAYMENT RESPONSE:",
        result
      );

      if (!response.ok) {

        throw new Error(

          result.message ||
          "Unable to create pending payment."

        );

      }

      // ===============================================
      // UPDATE LOCAL DATA
      // ===============================================

      const updatedBooking = {

        ...bookingData,

        payment_status: "Pending",

        booking_status:
          bookingData.booking_status || "Pending",

        payment_method: methodName

      };

      sessionStorage.setItem(

        "aviora_payment_booking",

        JSON.stringify(updatedBooking)

      );

      setBookingData(updatedBooking);

      setShowPendingSuccess(true);

    } catch (pendingError) {

      console.error(

        "PENDING PAYMENT ERROR:",

        pendingError

      );

      setError(

        pendingError.message ||
        "Unable to mark payment as pending."

      );

    } finally {

      setLoading(false);

    }

  };


  // =====================================================
  // LOADING PAGE
  // =====================================================

  if (!bookingData && !error) {

    return (

      <div className="payment-loading-page">

        <div className="payment-spinner"></div>

        <h2>
          Preparing secure payment...
        </h2>

      </div>

    );

  }


  // =====================================================
  // ERROR PAGE
  // =====================================================

  if (error && !bookingData) {

    return (

      <div className="payment-error-page">

        <FiAlertCircle />

        <h2>
          Payment Information Not Found
        </h2>

        <p>
          {error}
        </p>

        <button
          onClick={() => navigate("/packages")}
        >

          <FiArrowLeft />

          Back to Packages

        </button>

      </div>

    );

  }


  // =====================================================
  // TOTAL AMOUNT
  // =====================================================

  const totalAmount =
    Number(
      bookingData?.total_amount || 0
    );


  // =====================================================
  // MAIN UI
  // =====================================================

  return (

    <div className="payment-page">


      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <header className="payment-header">

        <div className="payment-navbar">

          <Link
            to="/"
            className="payment-logo"
          >

            <img
              src={logo}
              alt="AVIORA"
            />

            <div>

              <strong>
                AVIORA
              </strong>

              <span>
                Travels
              </span>

            </div>

          </Link>


          <div className="secure-payment-header">

            <FiLock />

            Secure Payment

          </div>

        </div>

      </header>


      {/* ================================================= */}
      {/* MAIN */}
      {/* ================================================= */}

      <main className="payment-main">

        <div className="payment-container">


          {/* BACK BUTTON */}

          <button
            className="payment-back-btn"
            onClick={() => navigate(-1)}
            disabled={loading}
          >

            <FiArrowLeft />

            Back to Booking

          </button>


          {/* HEADING */}

          <div className="payment-heading">

            <span>
              SECURE CHECKOUT
            </span>

            <h1>

              Complete Your

              <strong>
                {" "}Payment
              </strong>

            </h1>

            <p>

              Your journey is almost ready.
              Complete the payment to confirm
              your AVIORA experience.

            </p>

          </div>


          <div className="payment-layout">


            {/* ================================================= */}
            {/* LEFT SIDE */}
            {/* ================================================= */}

            <section className="payment-left">


              {/* PAYMENT METHODS */}

              <div className="payment-card">

                <div className="payment-card-heading">

                  <div className="payment-heading-icon">

                    <FiDollarSign />

                  </div>

                  <div>

                    <h2>
                      Choose Payment Method
                    </h2>

                    <p>
                      Select your preferred way to pay
                    </p>

                  </div>

                </div>


                <div className="payment-methods">


                  {/* CARD */}

                  <button
                    type="button"
                    className={
                      paymentMethod === "card"
                        ? "payment-method active"
                        : "payment-method"
                    }

                    onClick={() => {

                      setPaymentMethod("card");

                      setError("");

                    }}
                  >

                    <FiCreditCard />

                    <span>

                      <strong>
                        Credit / Debit Card
                      </strong>

                      <small>
                        Visa, Mastercard, RuPay
                      </small>

                    </span>

                    <div className="method-radio">

                      {paymentMethod === "card" && (
                        <FiCheck />
                      )}

                    </div>

                  </button>


                  {/* UPI */}

                  <button
                    type="button"
                    className={
                      paymentMethod === "upi"
                        ? "payment-method active"
                        : "payment-method"
                    }

                    onClick={() => {

                      setPaymentMethod("upi");

                      setError("");

                    }}
                  >

                    <FiSmartphone />

                    <span>

                      <strong>
                        UPI Payment
                      </strong>

                      <small>
                        Google Pay, PhonePe, Paytm
                      </small>

                    </span>

                    <div className="method-radio">

                      {paymentMethod === "upi" && (
                        <FiCheck />
                      )}

                    </div>

                  </button>


                  {/* BANK */}

                  <button
                    type="button"
                    className={
                      paymentMethod === "bank"
                        ? "payment-method active"
                        : "payment-method"
                    }

                    onClick={() => {

                      setPaymentMethod("bank");

                      setError("");

                    }}
                  >

                    <FiDollarSign />

                    <span>

                      <strong>
                        Bank Transfer
                      </strong>

                      <small>
                        Secure direct bank payment
                      </small>

                    </span>

                    <div className="method-radio">

                      {paymentMethod === "bank" && (
                        <FiCheck />
                      )}

                    </div>

                  </button>

                </div>

              </div>


              {/* ================================================= */}
              {/* CARD DETAILS */}
              {/* ================================================= */}

              {paymentMethod === "card" && (

                <div className="payment-card">

                  <div className="payment-card-heading">

                    <div className="payment-heading-icon">

                      <FiCreditCard />

                    </div>

                    <div>

                      <h2>
                        Card Details
                      </h2>

                      <p>
                        Enter your payment information
                      </p>

                    </div>

                  </div>


                  <div className="payment-form">


                    <div className="payment-field full">

                      <label>
                        Card Holder Name
                      </label>

                      <input
                        type="text"
                        name="card_name"
                        value={cardData.card_name}
                        onChange={handleCardChange}
                        placeholder="Name on card"
                      />

                    </div>


                    <div className="payment-field full">

                      <label>
                        Card Number
                      </label>

                      <div className="payment-input-icon">

                        <FiCreditCard />

                        <input
                          type="text"
                          name="card_number"
                          value={cardData.card_number}
                          onChange={handleCardChange}
                          placeholder="1234 5678 9012 3456"
                        />

                      </div>

                    </div>


                    <div className="payment-form-row">


                      <div className="payment-field">

                        <label>
                          Expiry Date
                        </label>

                        <input
                          type="text"
                          name="expiry"
                          value={cardData.expiry}
                          onChange={handleCardChange}
                          placeholder="MM/YY"
                        />

                      </div>


                      <div className="payment-field">

                        <label>
                          CVV
                        </label>

                        <input
                          type="password"
                          name="cvv"
                          value={cardData.cvv}
                          onChange={handleCardChange}
                          placeholder="•••"
                        />

                      </div>

                    </div>

                  </div>

                </div>

              )}


              {/* UPI INFO */}

              {paymentMethod === "upi" && (

                <div className="payment-card payment-method-info">

                  <FiSmartphone />

                  <h3>
                    Pay Using UPI
                  </h3>

                  <p>
                    After clicking Pay Now,
                    your UPI payment will be processed.
                  </p>

                </div>

              )}


              {/* BANK INFO */}

              {paymentMethod === "bank" && (

                <div className="payment-card payment-method-info">

                  <FiDollarSign />

                  <h3>
                    Bank Transfer
                  </h3>

                  <p>
                    Complete your secure bank payment
                    to confirm your booking.
                  </p>

                </div>

              )}


              {/* ERROR MESSAGE */}

              {error && (

                <div className="payment-error-message">

                  <FiAlertCircle />

                  {error}

                </div>

              )}


              {/* ================================================= */}
              {/* PAYMENT BUTTONS */}
              {/* ================================================= */}

              <div className="payment-buttons">

  <button
    className="pay-now-btn"
    onClick={handlePayment}
    disabled={loading}
  >
    {loading ? (
      <>
        <FiLoader className="payment-loader-icon" />
        Processing Payment...
      </>
    ) : (
      <>
        <FiLock />
        Pay ₹{totalAmount.toLocaleString("en-IN")}
      </>
    )}
  </button>

  <button
    className="pay-now-btn pay-later-btn"
    onClick={handlePendingPayment}
    disabled={loading}
  >
    <FiClock />
    Pay Later
  </button>

</div>

              {/* SECURITY */}

              <div className="payment-security-note">

                <FiShield />

                Your payment information is protected
                with secure encryption.

              </div>


            </section>


            {/* ================================================= */}
            {/* RIGHT SIDE - SUMMARY */}
            {/* ================================================= */}

            <aside className="payment-right">

              <div className="payment-summary">


                <div className="summary-header">

                  <span>
                    BOOKING SUMMARY
                  </span>

                  <div>
                    <FiCheck />
                  </div>

                </div>


                <h2>

                  {bookingData.package_name ||
                    "Your AVIORA Journey"}

                </h2>


                {bookingData.destination && (

                  <div className="summary-info">

                    <FiMapPin />

                    <span>
                      {bookingData.destination}
                    </span>

                  </div>

                )}


                {bookingData.travel_date && (

                  <div className="summary-info">

                    <FiCalendar />

                    <span>
                      {bookingData.travel_date}
                    </span>

                  </div>

                )}


                <div className="summary-info">

                  <FiUsers />

                  <span>

                    {bookingData.number_of_people || 1}
                    {" "}
                    Traveler(s)

                  </span>

                </div>


                <div className="payment-summary-line"></div>


                <div className="booking-number-row">

                  <span>
                    Booking ID
                  </span>

                  <strong>

                    {bookingData.booking_number ||
                      `#${bookingId}`}

                  </strong>

                </div>


                <div className="payment-summary-line"></div>


                <div className="payment-total">

                  <span>
                    Total Amount
                  </span>

                  <strong>

                    ₹{totalAmount.toLocaleString("en-IN")}

                  </strong>

                </div>


                <div className="payment-summary-benefits">

                  <p>
                    <FiCheck />
                    Secure payment
                  </p>

                  <p>
                    <FiCheck />
                    Instant booking confirmation
                  </p>

                  <p>
                    <FiCheck />
                    Trusted AVIORA experience
                  </p>

                </div>


              </div>

            </aside>


          </div>

        </div>

      </main>


      {/* ================================================= */}
      {/* FOOTER */}
      {/* ================================================= */}

      <footer className="payment-footer">

        <div>

          <strong>
            AVIORA
            <span> Travels</span>
          </strong>

          <p>
            Travel. Discover. Remember.
          </p>

        </div>

        <p>
          © 2026 AVIORA Travels.
          All Rights Reserved.
        </p>

      </footer>


      {/* ================================================= */}
      {/* PAID SUCCESS MODAL */}
      {/* ================================================= */}

      {showSuccess && (

        <div className="payment-success-overlay">

          <div className="payment-success-modal">


            <button
              className="payment-success-close"

              onClick={() => {

                setShowSuccess(false);

                navigate("/profile");

              }}
            >

              <FiX />

            </button>


            <div className="payment-success-check">

              <FiCheck />

            </div>


            <span className="payment-success-label">

              PAYMENT SUCCESSFUL

            </span>


            <h2>
              Your Journey is Confirmed!
            </h2>


            <p>

              Thank you for choosing AVIORA Travels.
              Your payment has been completed successfully.

            </p>


            <div className="payment-success-details">

              <div>

                <span>
                  Booking
                </span>

                <strong>

                  {bookingData.booking_number ||
                    `#${bookingId}`}

                </strong>

              </div>


              <div>

                <span>
                  Amount Paid
                </span>

                <strong>

                  ₹{totalAmount.toLocaleString("en-IN")}

                </strong>

              </div>


              <div>

                <span>
                  Status
                </span>

                <strong className="confirmed-status">

                  <FiCheck />

                  Confirmed

                </strong>

              </div>

            </div>


            <button
              className="payment-view-booking-btn"

              onClick={() => {

                setShowSuccess(false);

                navigate("/profile");

              }}
            >

              <FiCheck />

              View My Bookings

            </button>


            <button
              className="payment-home-btn"

              onClick={() => {

                setShowSuccess(false);

                navigate("/");

              }}
            >

              <FiHome />

              Go to Home

            </button>


          </div>

        </div>

      )}


      {/* ================================================= */}
      {/* PENDING SUCCESS MODAL */}
      {/* ================================================= */}

      {showPendingSuccess && (

        <div className="payment-success-overlay">

          <div className="payment-success-modal">


            <button
              className="payment-success-close"

              onClick={() => {

                setShowPendingSuccess(false);

                navigate("/profile");

              }}
            >

              <FiX />

            </button>


            <div className="payment-pending-icon">

              <FiClock />

            </div>


            <span className="payment-success-label">

              PAYMENT PENDING

            </span>


            <h2>
              Payment Can Be Completed Later
            </h2>


            <p>

              Your booking has been saved.
              Your payment is currently pending and
              will also appear in your payment history.

            </p>


            <div className="payment-success-details">

              <div>

                <span>
                  Booking
                </span>

                <strong>

                  {bookingData.booking_number ||
                    `#${bookingId}`}

                </strong>

              </div>


              <div>

                <span>
                  Amount
                </span>

                <strong>

                  ₹{totalAmount.toLocaleString("en-IN")}

                </strong>

              </div>


              <div>

                <span>
                  Payment Status
                </span>

                <strong className="pending-status">

                  <FiClock />

                  Pending

                </strong>

              </div>

            </div>


            <button
              className="payment-view-booking-btn"

              onClick={() => {

                setShowPendingSuccess(false);

                navigate("/profile");

              }}
            >

              <FiCalendar />

              View My Bookings

            </button>


            <button
              className="payment-home-btn"

              onClick={() => {

                setShowPendingSuccess(false);

                navigate("/");

              }}
            >

              <FiHome />

              Go to Home

            </button>


          </div>

        </div>

      )}


    </div>

  );

}