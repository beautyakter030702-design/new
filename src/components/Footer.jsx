import "./Footer.css";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">

                {/* Column 1 */}
                <div className="footer-col">
                    <h2 className="logo">Exclusive</h2>
                    <h4>Subscribe</h4>
                    <p>Get 10% off your first order</p>

                    <div className="subscribe-box">
                        <input type="email" placeholder="Enter your email" />
                        <button>→</button>
                    </div>
                </div>

                {/* Column 2 */}
                <div className="footer-col">
                    <h4>Support</h4>
                    <p>Rajnagar.Moulvibazar, Sylhet, <br />DH Sylhet, Bangladesh.</p>
                    <p>hasanshimran7@gmail.com</p>
                    <p>+8801792550866</p>
                </div>

                {/* Column 3 */}
                <div className="footer-col">
                    <h4>Account</h4>
                    <ul>
                        <li>My Account</li>
                        <li>Login / Register</li>
                        <li>Cart</li>
                        <li>Wishlist</li>
                        <li>Shop</li>
                    </ul>
                </div>

                {/* Column 4 */}
                <div className="footer-col">
                    <h4>Quick Link</h4>
                    <ul>
                        <li>Privacy Policy</li>
                        <li>Terms Of Use</li>
                        <li>FAQ</li>
                        <li>Contact</li>
                    </ul>
                </div>

                {/* Right column5 */}
                <div className="footer-col">
                    <h4>Download App</h4>
                    <p>Save $3 with App New User Only</p>

                    <div className="app-images">
                        <img src="Frame 720.png" alt="example" />


                    </div>

                    <div className="social-icons">
                        <FaFacebookF />
                        <FaTwitter />
                        <FaInstagram />
                        <FaLinkedin />
                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                © Copyright Rimel 2026. All right reserved
            </div>
        </footer>
    );
}