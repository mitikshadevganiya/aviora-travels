import React, { useEffect, useState } from "react";
import "./Slideshow.css";

export default function Slideshow({ images, title, location }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="gallery-card">
      <img src={images[current]} alt={title} className="gallery-img" />

      <div className="gallery-overlay">
        <h3>{title}</h3>
        <p>{location}</p>
      </div>
    </div>
  );
}