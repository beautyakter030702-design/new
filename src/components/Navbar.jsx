import "./Navbar.css";
import { FaSearch, FaHeart, FaShoppingCart, FaUser } from "react-icons/fa";
import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {

    const [open, setOpen] = useState(false);

    return (
        <header>
            {/* Top Bar */}
            <div className="top-bar">
                <p>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!</p>
                <span>English</span>
            </div>

            {/* Main Navbar */}
            <div className="navbar">
                <div className="logo">
                    <h2>Exclusive</h2>
                </div>

                <nav className="nav-links">
                    <Link to="/">Home</Link>
                    <Link to="/contact">Contact</Link>
                    <Link to="/about">About</Link>
                    <Link to="/signup">Sign Up</Link>
                    <Link to="/login">Login</Link>
                </nav>

                <div className="nav-right">

                    <div className="search-box">
                        <input type="text" placeholder="What are you looking for?" />
                        <FaSearch />
                    </div>

                    <div className="icons">
                        <Link to="/wishlist">
                            <FaHeart className="icon" />
                        </Link>

                        <Link to="/cart">
                            <FaShoppingCart className="icon" />
                        </Link>
                    </div>

                    {/* User Dropdown */}
                    <div className="user-menu">
                        <FaUser
                            className="icon"
                            onClick={() => setOpen(!open)}
                        />

                        {open && (
                            <div className="dropdown">
                                <Link to="/profile">Profile</Link>
                                <Link to="/login">Login</Link>
                                <Link to="/product">ProductDetails</Link>
                                <Link to="/wrong">NotFound</Link>
                            </div>
                        )}
                    </div>

                </div>
            </div>
        </header>
    );
}