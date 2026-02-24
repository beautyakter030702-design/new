import "./About.css";
// import Navbar from "../components/Navbar";
import {
    FaStore,
    FaDollarSign,
    FaUsers,
    FaMoneyBill,
    FaTwitter,
    FaInstagram,
    FaLinkedin,
} from "react-icons/fa";


import ooo from "../assets/ooo.png";
import ddd from "../assets/ddd.png";
import p1 from "../assets/p1.png";
import mmm from "../assets/mmm.png";

export default function About() {
    return (
        <>
            {/* About Section */}
            <section className="about-section">
                <div className="about-text">
                    <h1>Our Story</h1>
                    <p>
                        Launched in 2015, Exclusive is South Asia’s premier online shopping
                        marketplace with active presence in Bangladesh.
                    </p>
                    <p>
                        Exclusive has more than 1 Million products to offer, growing at a
                        very fast rate.
                    </p>
                </div>

                <div className="about-image">
                  
                    <img src={assets/ooo.png} alt="about" />
                </div>
            </section>

            {/* Stats Section */}
            <section className="stats">
                <div className="stat-card">
                    <FaStore />
                    <h2>10.5k</h2>
                    <p>Sellers active on our site</p>
                </div>

                <div className="stat-card active">
                    <FaDollarSign />
                    <h2>33k</h2>
                    <p>Monthly Product Sale</p>
                </div>

                <div className="stat-card">
                    <FaUsers />
                    <h2>45.5k</h2>
                    <p>Customers active on our site</p>
                </div>

                <div className="stat-card">
                    <FaMoneyBill />
                    <h2>25k</h2>
                    <p>Annual gross sale</p>
                </div>
            </section>

            {/* Team Section */}
            <section className="team-section">
                <div className="team-container">
                    <div className="team-card">
                        <img src={ddd} alt="Tom Cruise" />
                        <h3>Tom Cruise</h3>
                        <p>Founder & Chairman</p>
                        <div className="social-icons">
                            <FaTwitter />
                            <FaInstagram />
                            <FaLinkedin />
                        </div>
                    </div>

                    <div className="team-card">
                        <img src={p1} alt="Emma Watson" />
                        <h3>Emma Watson</h3>
                        <p>Managing Director</p>
                        <div className="social-icons">
                            <FaTwitter />
                            <FaInstagram />
                            <FaLinkedin />
                        </div>
                    </div>

                    <div className="team-card">
                        <img src={mmm} alt="Will Smith" />
                        <h3>Will Smith</h3>
                        <p>Product Designer</p>
                        <div className="social-icons">
                            <FaTwitter />
                            <FaInstagram />
                            <FaLinkedin />
                        </div>
                    </div>
                </div>

                <div className="slider-dots">
                    <span></span>
                    <span className="active"></span>
                    <span></span>
                </div>
            </section>
        </>
    );
}