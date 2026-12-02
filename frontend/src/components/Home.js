import React, { useEffect } from 'react'
import {Link} from 'react-router-dom'
import './Home.css'
import Header from "../components/Header";
import Footer from "../components/Footer";
import Slideshow from "./Slideshow";

import { useState } from 'react';
import img1 from './goa.jpg';
import img2 from './switzerland.jpg.jpeg';
import img3 from './dubai.jpg';
import img4 from './bali.jpeg';
import img5 from './kashmir.jpeg';
import travelVideo from "./travel4.mp4";
import img6 from './kedarnath.jpeg';
import img7 from './jaipur.jpeg';
import img8 from './kashi.jpeg';
import img9 from './rishikesh.jpeg';
import img10 from "./kedarnath1.jpeg";
import img11 from "./jaipur1.jpeg";
import img12 from "./kashi1.avif";
import img13 from "./rishikesh1.jpeg";
import {
  FaGlobeAsia,
  FaTags,
  FaHeadset,
  FaSuitcaseRolling
}from "react-icons/fa";
import { FaPlane } from 'react-icons/fa';

 
export default function Home({darkMode,setDarkMode}) {

  const[current,setCurrent] = useState(0);
  const [galleryIndex, setGalleryIndex] = useState(0);
 

  // auto change every 3 seconds
  useEffect(()=>{
    const interval = setInterval(()=>{
      setCurrent((prev)=>(prev + 1) % places.length);
    },3000);
    return ()=>clearInterval(interval);
  },[]);

  // next & previous
  const nextSlide=()=>{
    setCurrent((current+1)%places.length)
    ;
  }
  const prevSlide=()=>{
    setCurrent((current-1+places.length)%places.length);
  }
  

  {/* overlapping images */}
       const places = [
        {
          name: "Goa",
          country:"India",
          image:img1,
       },
       {
        name:"Switzer Land",
        country:"Swiss Alps",
        image:img2,
       },
       {
        name:"Dubai",
        country:"United Arab Emirates",
        image:img3,
       },
       {
        name:"Bali",
        country:"Indonesia",
        image:img4,
       },
       {
        name:"Kashmir",
        country:"India",
        image:img5,
      },     
      ];

      const galleryPlaces = [
        [img6, img10],
        [img7, img11],
        [img8, img12],
        [img9, img13],
      ];


  return (
    <div className={darkMode ? "dark-theme":"light-theme"}>

       <Header
  darkMode={darkMode}
  setDarkMode={setDarkMode}
  
/>
        {/* side content */}
        <div className='hero'>
          <div className='hero-text'>
            <p className='explore-text'>Explore the World
              <FaPlane className='plane-top'/>
            </p>
            <h1>
              Discover<br /> 
              <span className='dream-text'>Dream</span><br />
              Destinations
              </h1>
            <p className='hero-description'>Find awesome places and unforgettable experiences.</p>
            <button className='explore-btn-home' >
              <span className='explore-label'>Explore Now</span>
              <span className='arrow-circle'>➜</span>
            </button>
          </div>
       

        {/* slider images */}
        <div className="slider">
            <button className="left" onClick={prevSlide}>❮</button>  
              <div className="cards">
                {places.map((place,index)=>{
                  let position=index-current; 
                  if(position<0)
                  position+=places.length;

                  return(
                <div
                key={index}
                className={`card position-${position}`}
                >
                <img src={place.image} alt="" />
                <div className="overlay">
                <h2>{place.name}</h2>
                <p>{place.country}</p>
                </div>
            </div>
              )
              })}
              </div>
              <button className="right" onClick={nextSlide}>
              ❯
              </button>
              </div>
               </div>

          {/* video */}

           <div className="video-section">
          <video autoPlay muted loop playsInline>
              <source src={travelVideo} type="video/mp4" />
          </video>

          <div className='video-gradient'></div>

          <div className="video-overlay">
              <h2>Experience The World</h2>
              <p>Watch and feel the beauty of breathtaking destinations.</p>
          </div>
          </div> 


          {/* Features Section */}

<div className="features">

  <div className="feature-box">
    <div className="icon-circle">
      <FaGlobeAsia className="feature-icon" />
    </div>

    <div className="feature-content">
      <h3><strong>Top Destinations</strong></h3>
      <p>Explore breathtaking destinations across the world with carefully planned travel experiences.</p>
    </div>
  </div>

  <div className="feature-box">
    <div className="icon-circle">
      <FaTags className="feature-icon" />
    </div>

    <div className="feature-content">
      <h3><strong>Best Price Guarantee</strong></h3>
      <p>Enjoy affordable travel packages with the best deals and no hidden charges.</p>
    </div>
  </div>

  <div className="feature-box">
    <div className="icon-circle">
      <FaHeadset className="feature-icon" />
    </div>

    <div className="feature-content">
      <h3><strong>24/7 Customer Support</strong></h3>
      <p>Our travel experts are available anytime to assist you before and during your journey.</p>
    </div>
  </div>

  <div className="feature-box">
    <div className="icon-circle">
      <FaSuitcaseRolling className="feature-icon" />
    </div>

    <div className="feature-content">
      <h3><strong>Memorable Experiences</strong></h3>
      <p>Create unforgettable memories with exciting adventures, cultural tours, and luxury stays.</p>
    </div>
  </div>

</div>

         {/* Popular Destinations */}

        <div className="gallery-section">

        <Slideshow
          images={[img6, img10]}
          title="Kedarnath"
          location="India"
        />

        <Slideshow
          images={[img7, img11]}
          title="Jaipur"
          location="India"
        />

        <Slideshow
          images={[img8, img12]}
          title="Kashi"
          location="India"
        />

        <Slideshow
          images={[img9, img13]}
          title="Rishikesh"
          location="India"
        />

</div>

{/* footer */}
<Footer />
</div>
)
}
