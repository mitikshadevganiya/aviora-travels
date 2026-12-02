import React from "react";
import "./Footer.css";

export default function Footer() {
return ( <footer className="footer">

        <div className="footer-container">

            <div className="footer-about">
                <h2>
                    AVIORA <span>Travels</span>
                </h2>

                <p>
                    Discover breathtaking destinations, unforgettable adventures,
                    and luxury travel experiences around the world.
                </p>
            </div>

            <div className="footer-links">
                <h3>Quick Links</h3>

                <a href="#">Home</a>
                <a href="#">Explore</a>
                <a href="#">Packages</a>
                <a href="#">Book Now</a>
                <a href="#">Contact</a>
            </div>

            <div className="footer-destination">
                <h3>Popular Destinations</h3>

                <a href="#">Goa</a>
                <a href="#">Dubai</a>
                <a href="#">Bali</a>
                <a href="#">Kashmir</a>
                <a href="#">Switzerland</a>
            </div>

            <div className="footer-contact">
                <h3>Contact</h3>

                <p>📍 Ahmedabad, India</p>
                <p>📞 +91 98765 43210</p>
                <p>✉ info@avioratravels.com</p>
            </div>

        </div>

        <div className="footer-bottom">
            <p>© 2026 AVIORA Travels. All Rights Reserved.</p>
        </div>

    </footer>
);


}
