import React, { useState } from "react";
import "./Login.css";
import logo from "./logo.jpeg";
import { Link, useNavigate } from "react-router-dom";
import travel from "./login_img.jpeg";
import { FaHeart } from "react-icons/fa";
import Header from "../components/Header";
import Footer from "../components/Footer";

import { FiSun, FiMoon } from "react-icons/fi";
import { HiOutlineUser } from "react-icons/hi2";

import {
  FiMail,
  FiLock,
  FiEye,
  FiEyeOff,
  FiArrowRight,
  FiCompass
} from "react-icons/fi";

function Login({darkMode,setDarkMode}) {

  const [showPassword, setShowPassword] = useState(false);

  // Login form data
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Login message
  // const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();


  // =========================
  // LOGIN FUNCTION
  // =========================

  const handleLogin = async (e) => {

    e.preventDefault();


    // Check empty fields
    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }

    setLoading(true);

    try {

      const response = await fetch("http://localhost:5000/login", {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          email: email,
          password: password
        })

      });


      const data = await response.json();


      // =========================
      // LOGIN SUCCESS
      // =========================

      if (response.ok && data.success) {

        alert("Login successful!");

        console.log("Logged in user:", data.user);


        // Save logged-in user
        localStorage.setItem(
          "user",
          JSON.stringify(data.user)
        );


        // Go to homepage
        setTimeout(() => {
          navigate("/");
        }, 500);

      }

      // =========================
      // LOGIN FAILED
      // =========================

      else {

        alert(
          data.message || "Invalid email or password"
        );

      }

    }

    catch (error) {

      console.error("Login error:", error);

      alert(
        "Unable to connect to server"
      );

    }

    finally {

      setLoading(false);

    }

  };


  return (

    <div
      className={
        darkMode
          ? "dark-theme login-page"
          : "light-theme login-page"
      }
    >

      {/* ================= HEADER ================= */}

      <Header
  darkMode={darkMode}
  setDarkMode={setDarkMode}
/>

      {/* ================= MAIN CARD ================= */}

      <div className="login-container">


        {/* ================= LEFT SIDE ================= */}

        <div className="left-panel">

          <img
            src={travel}
            alt="travel"
          />

          <div className="overlay"></div>


          <div className="left-content">

            <p className="small-title">
              EXPLORE • DREAM • DISCOVER
            </p>


            <h1>

              Explore <br />

              <span>The World</span>

            </h1>


            <p className="description">

              Discover amazing destinations and create
              unforgettable memories around the world.

            </p>


            <button className="explore-btn">

              Explore More

            </button>

          </div>


          {/* ================= STATS ================= */}

          <div className="stats-box">

            <div className="stat">

              <h3>250+</h3>

              <p>Destinations</p>

            </div>


            <div className="stat">

              <h3>15K+</h3>

              <p>Travelers</p>

            </div>


            <div className="stat">

              <h3>4.9★</h3>

              <p>Rating</p>

            </div>

          </div>

        </div>


        {/* ================= RIGHT SIDE ================= */}

        <div className="right-panel">


          <div className="logo-circle">

            <FiCompass />

          </div>


          <h2>
            Welcome Back
          </h2>


          <p className="subtitle">

            Login to continue your journey with Aviora

          </p>


          {/* ================= LOGIN FORM ================= */}

          <form onSubmit={handleLogin}>


            {/* EMAIL */}

            <div className="input-box">

              <FiMail className="icon" />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
              />

            </div>


            {/* PASSWORD */}

            <div className="input-box">

              <FiLock className="icon" />

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                placeholder="Password"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
              />


              <span
                className="eye"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >

                {showPassword
                  ? <FiEyeOff />
                  : <FiEye />
                }

              </span>

            </div>


            {/* LOGIN BUTTON */}

            <button
              type="submit"
              className="create-btn"
              disabled={loading}
            >

              {loading
                ? "Logging in..."
                : "Login"
              }

              {!loading && <FiArrowRight />}

            </button>

          </form>


          {/* ================= DIVIDER ================= */}

          <div className="divider">

            <span></span>

            <p>OR</p>

            <span></span>

          </div>


          {/* ================= GOOGLE ================= */}

          <button className="google-btn">

            <img
              src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
              alt="google"
            />

            Continue with Google

          </button>


          {/* ================= REGISTER LINK ================= */}

          <div className="login-link">

            Don't have an account?

            {" "}

            <Link to="/register">
              Register
            </Link>

          </div>


        </div>

      </div>

    </div>

  );

}

export default Login;