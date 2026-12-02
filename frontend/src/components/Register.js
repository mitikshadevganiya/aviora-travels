import React, { useState } from "react";
import {Link} from 'react-router-dom'
import "./Register.css";
import logo from './logo.jpeg'
import { FaHeart } from "react-icons/fa";
import {
  FaPlane,
  FaUser,
  FaCalendarAlt,
  FaGlobe
} from "react-icons/fa";
import { HiOutlineUser } from 'react-icons/hi2';

import {
FiSun,
FiMoon,
FiMail,
FiPhone,
FiLock,
FiEye,
FiEyeOff
} from "react-icons/fi";

import travelVideo from "./register_video.mp4";

function Register({darkMode,setDarkMode}) {

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // store data
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [country, setCountry] = useState("");
  const [dob, setDob] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  
  // function
  const handleRegister = async (e) => {
    e.preventDefault();

    if(password !== confirmPassword)
    {
      alert("password do not match!");
      return;
    }


    try {
        const response = await fetch("http://localhost:5000/register", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                first_name: firstName,
                last_name: lastName,
                email: email,
                mobile: mobile,
                country: country,
                dob: dob,
                password: password
            })
        });

        const data = await response.json();

        alert(data.message);

    } catch (error) {
        console.log(error);
        alert("Error connecting to server");
    }
};

  return (
    <div className={darkMode ? "dark-theme register-page":"light-theme register-page"}>
        <header>
          <nav className='nav-bar'>

            <div className='logo'>
              <img src={logo} alt='logo'></img>
              <h2>AVIORA<span>Travels</span></h2>
            </div>

            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/register">Register</Link></li>
              <li><a href='#'>Explore Destination</a></li>
              <li><a href='#'>Pacakges</a></li>
              <li><a href='#'>Book Now</a></li>
              <li><a href='#'>Contact</a></li>
              <li><a href='#'>Profile</a></li>
            </ul>

            <div className='buttons'>

              {/* Wishlist */}
              <button className="wishlist" title="Wishlist">
                  <FaHeart />
              </button>
              
                <button className='theme-btn' onClick={()=>setDarkMode(!darkMode)}>
                  {darkMode?<FiSun/>:<FiMoon/>}
                </button>
      
                <button href="/login" className="login">
                    <HiOutlineUser className="login-icon"/>Login</button>
            </div>
          </nav>
        </header>

        <div className="register-main">
      {/* ================= VIDEO SECTION ================= */}

      <div className="register-video-section">

        <video
          className="register-video"
          src={travelVideo}
          autoPlay
          muted
          loop
          playsInline
        />

        {/* <div className="video-overlay"></div> */}

        <div className="video-content">

          <div className="video-logo">
            <FaPlane />
            <span>Aviora</span>
          </div>

          <h1>
            Your Journey
            <br />
            Starts Here
          </h1>

          <p>
            Explore new places, discover beautiful
            destinations and create unforgettable memories.
          </p>

        </div>

      </div>


      {/* ================= REGISTER SECTION ================= */}

      <div className="register-section">

        <div className="register-card">

          {/* Logo */}

          <div className="register-logo">
            <FaPlane />
            <span>Aviora</span>
          </div>

          <h2>Register</h2>

          <p className="register-subtitle">
            Join Aviora and start your journey
          </p>


          <form onSubmit={handleRegister}>

            {/* ================= FIRST + LAST NAME ================= */}

            <div className="name-row">

              <div className="field">

                <label>First Name</label>

                <div className="register-input-box">

                  <FaUser className="register-icon" />

                  <input
                    type="text"
                    placeholder="First name" value={firstName} onChange={(e)=>setFirstName(e.target.value)}
                  />

                </div>

              </div>


              <div className="field">

                <label>Last Name</label>

                <div className="register-input-box">

                  <FaUser className="register-icon" />

                  <input
                    type="text"
                    placeholder="Last name" value={lastName} onChange={(e)=>setLastName(e.target.value)}
                  />

                </div>

              </div>

            </div>


            {/* ================= EMAIL ================= */}

            <label>Email Address</label>

            <div className="register-input-box">

              <FiMail className="register-icon" />

              <input
                type="email"
                placeholder="Enter your email" value={email} onChange={(e)=>setEmail(e.target.value)}
              />

            </div>


            {/* ================= PHONE ================= */}

            <label>Mobile Number</label>

            <div className="register-input-box">

              <FiPhone className="register-icon" />

              <input
                type="tel"
                placeholder="Enter mobile number" value={mobile} onChange={(e)=>setMobile(e.target.value)}
              />

            </div>


            {/* ================= COUNTRY ================= */}

            <label>Country</label>

            <div className="register-input-box">

              <FaGlobe className="register-icon" />

              <select defaultValue="" value={country} onChange={(e)=>setCountry(e.target.value)}>

                <option value="" disabled>
                  Select your country
                </option>

                <option>India</option>
                <option>United States</option>
                <option>United Kingdom</option>
                <option>Canada</option>
                <option>Australia</option>
                <option>France</option>
                <option>Germany</option>
                <option>Switzerland</option>
                <option>Japan</option>
                <option>Dubai</option> 

              </select>

            </div>


            {/* ================= DATE OF BIRTH ================= */}

            <label>Date of Birth</label>

            <div className="register-input-box">

              <FaCalendarAlt className="register-icon" />

              <input
                type="date" value={dob} onChange={(e)=>setDob(e.target.value)}
              />

            </div>


            {/* ================= PASSWORD ================= */}

            <label>Password</label>

            <div className="register-input-box">

              <FiLock className="register-icon" />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Create password" value={password} onChange={(e)=>setPassword(e.target.value)}
              />

              <span
                className="password-eye"
                onClick={() =>
                  setShowPassword(!showPassword)
                }
              >
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </span>

            </div>


            {/* ================= CONFIRM PASSWORD ================= */}

            <label>Confirm Password</label>

            <div className="register-input-box">

              <FiLock className="register-icon" />

              <input
                type={
                  showConfirmPassword
                    ? "text"
                    : "password"
                }
                placeholder="Confirm password" value={confirmPassword} onChange={(e)=>setConfirmPassword(e.target.value)}
              />

              <span
                className="password-eye"
                onClick={() =>
                  setShowConfirmPassword(
                    !showConfirmPassword
                  )
                }
              >
                {showConfirmPassword
                  ? <FiEyeOff />
                  : <FiEye />
                }
              </span>

            </div>


            {/* ================= TERMS ================= */}

            <div className="terms-box">

              <input
                type="checkbox"
                id="terms"
              />

              <label htmlFor="terms">
                I agree to the Terms & Conditions
              </label>

            </div>


            {/* ================= REGISTER BUTTON ================= */}

            <button
              type="submit"
              className="register-btn"
            >
              Register
            </button>

          </form>


          {/* ================= LOGIN LINK ================= */}

          <p className="login-text">

            Already have an account?

            <a href="/login">
              Login
            </a>

          </p>
        </div>
      </div>
    </div>

   {/*=========traveller reviews======== */}

<section className="reviews-section">

  <div className="reviews-heading">

    <span className="reviews-small-title">
      TRAVELER EXPERIENCES
    </span>

    <h2>
      What Our Travelers Say
    </h2>

    <p>
      Real experiences from travelers who explored
      the world with Aviora.
    </p>

  </div>


  <div className="reviews-container">


    {/* REVIEW 1 */}

    <div className="review-card">

      <div className="review-stars">
        ★★★★★
      </div>

      <p className="review-message">
        "Aviora made our trip absolutely unforgettable.
        Everything was beautifully planned and the
        experience was amazing."
      </p>

      <div className="review-user">

        <div className="user-avatar">
          PS
        </div>

        <div>
          <h4>Priya Shah</h4>
          <span>India</span>
        </div>

      </div>

    </div>


    {/* REVIEW 2 */}

    <div className="review-card">

      <div className="review-stars">
        ★★★★★
      </div>

      <p className="review-message">
        "The booking process was simple and smooth.
        I loved the destinations and the entire travel
        experience with Aviora."
      </p>

      <div className="review-user">

        <div className="user-avatar">
          RP
        </div>

        <div>
          <h4>Rahul Patel</h4>
          <span>India</span>
        </div>
      </div>
    </div>


    {/* REVIEW 3 */}

    <div className="review-card">

      <div className="review-stars">
        ★★★★★
      </div>

      <p className="review-message">
        "Beautiful destinations, excellent service and
        unforgettable memories. Aviora is definitely
        my choice for my next journey."
      </p>

      <div className="review-user">
        <div className="user-avatar">
          AM
        </div>
        <div>
          <h4>Ananya Mehta</h4>
          <span>India</span>
        </div>

      </div>

    </div>

  </div>
</section>
</div>
  );
}

export default Register;
