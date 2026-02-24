import "./Login.css";
import { Link } from "react-router-dom";

export default function Login() {
    return (
        <div className="login-page">

            <div className="login-container">

                {/* LEFT SIDE IMAGE */}
                <div className="login-left">
                    <img src="/Side Image.png" alt="login" />
                </div>

                {/* RIGHT SIDE FORM */}
                <div className="login-right">
                    <h2>Log in to Exclusive</h2>
                    <p>Enter your details below</p>

                    <form className="login-form">
                        <input type="text" placeholder="Email or Phone Number" />
                        <input type="password" placeholder="Password" />

                        <div className="login-actions">
                            <button type="submit" className="login-btn">
                                Log In
                            </button>

                            <Link to="/forgot" className="forgot-link">
                                Forget Password?
                            </Link>
                        </div>
                    </form>
                </div>

            </div>
        </div>
    );
}