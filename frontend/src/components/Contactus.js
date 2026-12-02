import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Contactus.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

import {
  FiSun,
  FiMoon,
  FiMail,
  FiPhone,
  FiMapPin,
} from "react-icons/fi";

import {
  FaWhatsapp,
  FaInstagram,
  FaYoutube,
  FaFacebookF,
  FaXTwitter,
  FaLinkedinIn,
} from "react-icons/fa6";

function ContactUs() {
  const [darkMode, setDarkMode] = useState(false);
  const [message, setMessage] = useState("");
  const [greetingIndex, setGreetingIndex] = useState(0);

  const greetings = [
    "Hello",
    "Hyy",
    "Namaste!",
    "નમસ્તે",
    "Kem Cho?",
    "નમસ્કાર",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setGreetingIndex(
        (prevIndex) => (prevIndex + 1) % greetings.length
      );
    }, 2000);

    return () => {
      clearInterval(interval);
    };
  }, []);


  return (
    <div
      className={`contact-page ${
        darkMode ? "dark-theme" : "light-theme"
      }`}
    >

      {/* ================= NAVBAR ================= */}
 <Header
  darkMode={darkMode}
  setDarkMode={setDarkMode}
  
/>

      {/* ================= HERO ================= */}

      <section className="contact-hero">

        <div className="contact-hero-overlay"></div>

        <div className="contact-hero-content">

          <p className="contact-script-title">
            Let's Make Your Journey Special
          </p>

          <h1>
            Plan Your Next
            <span> Adventure</span>
          </h1>

          <p className="contact-hero-description">
            Have a destination in mind? Our travel experts are
            ready to turn your travel dreams into unforgettable
            experiences.
          </p>

          <div className="contact-hero-line"></div>

        </div>

      </section>


      {/* ================= INTRO ================= */}

      <section className="contact-intro">

        <div className="contact-intro-left">

          <p className="contact-small-heading">
            CONTACT AVIORA
          </p>

          <h2>
            Your Journey
            <br />

            Starts With A

            <span className="contact-changing-greeting">
              {greetings[greetingIndex]}.
            </span>

          </h2>

        </div>


        <div className="contact-intro-right">

          <p>
            Whether you're planning a peaceful getaway, an exciting
            adventure, or a luxury holiday, we're here to help you
            create the perfect trip.
          </p>

          <p>
            Tell us where you want to go and we'll take care of
            the rest.
          </p>

        </div>

      </section>


      {/* ================= CONTACT DETAILS ================= */}

      <section className="contact-details">

        <div className="contact-detail-card">

          <div className="contact-detail-icon">
            <FiPhone />
          </div>

          <div>

            <span>CALL US</span>

            <h3>+91 90995 99331</h3>

            <p>
              Mon - Sat, 9:00 AM - 7:00 PM
            </p>

          </div>

        </div>


        <div className="contact-detail-card">

          <div className="contact-detail-icon">
            <FiMail />
          </div>

          <div>

            <span>EMAIL US</span>

            <h3>
              info@avioratravels.com
            </h3>

            <p>
              We usually reply within 24 hours
            </p>

          </div>

        </div>


        <div className="contact-detail-card">

          <div className="contact-detail-icon">
            <FiMapPin />
          </div>

          <div>

            <span>VISIT US</span>

            <h3>
              Ahmedabad, Gujarat
            </h3>

            <p>India</p>

          </div>

        </div>

      </section>


      {/* ================= FORM + MAP ================= */}

      <section className="contact-main">


        {/* FORM */}

        <div className="contact-message-area">

          <div className="contact-section-label">
            SEND US A MESSAGE
          </div>

          <h2>
            Let's Talk About
            <span> Your Trip</span>
          </h2>

          <p className="contact-form-description">
            Fill in the details below and our travel experts
            will contact you shortly.
          </p>


          <div className="contact-form-row">

            <div className="contact-input-group">

              <label>Your Name</label>

              <input
                type="text"
                placeholder="Enter your name"
              />

            </div>


            <div className="contact-input-group">

              <label>Mobile Number</label>

              <input
                type="tel"
                placeholder="+91 XXXXX XXXXX"
              />

            </div>

          </div>


          <div className="contact-input-group">

            <label>Email Address</label>

            <input
              type="email"
              placeholder="Enter your email"
            />

          </div>


          <div className="contact-input-group">

            <label>
              What are you planning?
            </label>

            <select>

              <option value="">
                Select your travel type
              </option>

              <option>Honeymoon</option>
              <option>Family Vacation</option>
              <option>Adventure Trip</option>
              <option>Luxury Holiday</option>
              <option>International Trip</option>

            </select>

          </div>


          <div className="contact-input-group">

            <label>Your Message</label>

            <textarea
              maxLength="300"
              value={message}
              onChange={(e) =>
                setMessage(e.target.value)
              }
              placeholder="Tell us about your dream destination..."
            />

            <div className="contact-message-counter">
              {message.length} / 300
            </div>

          </div>


          <button className="contact-send-btn">
            Send Message
            <span>→</span>
          </button>

        </div>


        {/* MAP */}

        <div className="contact-map-area">

          <div className="contact-map-heading">

            <p>FIND US</p>

            <h3>
              Come Say <span>Hello!</span>
            </h3>

          </div>


          <div className="contact-map-container">

            <iframe
              title="Aviora Travels Location"
              src="https://www.google.com/maps?q=Ahmedabad,Gujarat,India&output=embed"
              loading="lazy"
              allowFullScreen
            ></iframe>


            <div className="contact-map-location-card">

              <div className="contact-map-pin">
                <FiMapPin />
              </div>

              <div>

                <strong>
                  Aviora Travels
                </strong>

                <p>
                  Ahmedabad, Gujarat
                  <br />
                  India
                </p>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= WHATSAPP ================= */}

      <section className="contact-travel-help">

        <div className="contact-travel-help-content">

          <div className="contact-whatsapp-circle">
            <FaWhatsapp />
          </div>

          <div>

            <p>NEED QUICK HELP?</p>

            <h2>
              Talk to a Travel Expert
            </h2>

          </div>

        </div>


        <a
          href="https://wa.me/919099599331?text=Hello%20Aviora%20Travels"
          target="_blank"
          rel="noopener noreferrer"
          className="contact-whatsapp-btn"
        >
          Chat on WhatsApp
          <span>→</span>
        </a>

      </section>


      {/* ================= SOCIAL ================= */}

      <section className="contact-social-section">

        <p>
          FOLLOW OUR JOURNEY
        </p>

        <h2>
          Travel With Us
        </h2>


        <div className="contact-social-icons">

          <a href="#">
            <FaInstagram />
          </a>

          <a href="#">
            <FaYoutube />
          </a>

          <a href="#">
            <FaFacebookF />
          </a>

          <a href="#">
            <FaXTwitter />
          </a>

          <a href="#">
            <FaLinkedinIn />
          </a>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <Footer />

    </div>
  );
}

export default ContactUs;