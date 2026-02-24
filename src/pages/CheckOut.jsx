import React from "react";
 import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Checkout.css";

export default function Checkout() {
    return (
        <>
            <Navbar />
            <section className="checkout">
                <div className="container">
                    <h1>Checkout</h1>
                    <p>Review your order and complete the payment.</p>

                    <div className="order-summary">
                        <div className="item">
                            <span>Cappuccino</span>
                            <span>$5.00</span>
                        </div>
                        <div className="item">
                            <span>Espresso</span>
                            <span>$3.00</span>
                        </div>
                        <div className="total">
                            <strong>Total</strong>
                            <strong>$8.00</strong>
                        </div>
                        <button className="btn">Proceed to Payment</button>
                    </div>
                </div>
            </section>
            <Footer />
        </>
    );
}