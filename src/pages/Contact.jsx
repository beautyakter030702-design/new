import React from "react";
import "./Contact.css";

export default function Contact() {
    return (
        <div className="contact-page">
            <div className="contact-wrapper">

                {/* Left Contact Info */}
                <div className="contact-info">
                    <div className="info-card">
                        <h3>Call To Us</h3>
                        <p>We are available 24/7, 7 days a week.</p>
                        <p>Phone: 000000000</p>
                    </div>

                    <div className="info-card">
                        <h3>Write To Us</h3>
                        <p>Fill out our form and we will contact you within 24 hours.</p>
                        <p>Email: beautyhasan@gmail.com</p>
                        <p>Email: beautyhasan@gmail.com</p>
                    </div>
                </div>

                {/* Right Contact Form */}
                <div className="contact-form-wrapper">
                    <form className="contact-form">
                        <input type="text" placeholder="Your Name *" required />
                        <input type="email" placeholder="Your Email *" required />
                        <input type="text" placeholder="Your Phone" />
                        <textarea placeholder="Your Message" rows="6" required></textarea>
                        <button type="submit">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
}