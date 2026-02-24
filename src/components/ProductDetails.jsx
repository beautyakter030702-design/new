import "./ProductDetails.css";
import { FaStar, FaTruck, FaUndo } from "react-icons/fa";

export default function ProductDetails() {
    return (
        <div className="product-page">

            <div className="product-container">

                {/* LEFT SIDE - IMAGES */}
                <div className="product-images">
                    <div className="thumbnail-images">
                        <img src="/g1.png" alt="" />
                        <img src="/g2.png" alt="" />
                        <img src="/g3.png" alt="" />
                        <img src="/g4.png" alt="" />
                    </div>

                    <div className="main-image">
                        <img src="/gamepad.png" alt="Gamepad" />
                    </div>
                </div>

                {/* RIGHT SIDE - DETAILS */}
                <div className="product-info">
                    <h2>Havic HV G-92 Gamepad</h2>

                    <div className="rating">
                        <FaStar className="star" />
                        <FaStar className="star" />
                        <FaStar className="star" />
                        <FaStar className="star" />
                        <FaStar className="star gray" />
                        <span>(150 Reviews)</span>
                    </div>

                    <h3 className="price">$192.00</h3>

                    <p className="description">
                        PlayStation 5 Controller Skin High quality vinyl with air
                        channel adhesive for easy bubble free install & mess free removal.
                    </p>

                    {/* Colors */}
                    <div className="options">
                        <p>Colours:</p>
                        <div className="colors">
                            <span className="color black"></span>
                            <span className="color red"></span>
                        </div>
                    </div>

                    {/* Size */}
                    <div className="options">
                        <p>Size:</p>
                        <div className="sizes">
                            <button>XS</button>
                            <button>S</button>
                            <button className="active">M</button>
                            <button>L</button>
                            <button>XL</button>
                        </div>
                    </div>

                    {/* Quantity + Button */}
                    <div className="buy-section">
                        <div className="quantity">
                            <button>-</button>
                            <span>2</span>
                            <button>+</button>
                        </div>

                        <button className="buy-btn">Buy Now</button>
                    </div>

                    {/* Delivery Box */}
                    <div className="delivery-box">
                        <div className="delivery-item">
                            <FaTruck />
                            <div>
                                <h4>Free Delivery</h4>
                                <p>Enter your postal code for Delivery Availability</p>
                            </div>
                        </div>

                        <div className="delivery-item">
                            <FaUndo />
                            <div>
                                <h4>Return Delivery</h4>
                                <p>Free 30 Days Delivery Returns. Details</p>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}