import React from "react";
import "./Home.css";


import {
    FaMobileAlt,
    FaLaptop,
    FaCamera,
    FaHeadphones,
    FaGamepad
} from "react-icons/fa";
// const flashProducts

const flashProducts = [
    { id: 1, name: "HAVIT HV-G92 GAMapad Gamepad", price: 120, oldPrice: 160, discount: 40, img: "/g92.png" },
    { id: 2, name: " AK-900wired Keyboard", price: 960, oldPrice: 1160, discount: 35, img: "/2.png" },
    { id: 3, name: " IPS LCD GamingMonitor", price: 370, oldPrice: 400, discount: 32, img: "/Framen.png" },
    { id: 4, name: "S-SERIES Camfart Chair", price: 375, oldPrice: 400, discount: 25, img: "/mnn.png" },
];
// Categories
const categories = [
    { name: "Phones", icon: <FaMobileAlt /> },
    { name: "Computers", icon: <FaLaptop /> },
    { name: "Camera", icon: <FaCamera /> },
    { name: "HeadPhones", icon: <FaHeadphones /> },
    { name: "Gaming", icon: <FaGamepad /> },
];

const products = [
    {
        id: 1,
        name: "Canon EOS DSLR Camera",
        price: 360,
        rating: 5,
        reviews: 95,
        img: "/camera.png",
    },
    {
        id: 2,
        name: "ASUS FHD Gaming Laptop",
        price: 700,
        rating: 4,
        reviews: 325,
        img: "/laptop.png",
    },
    {
        id: 3,
        name: "Curology Product Set",
        price: 500,
        rating: 4,
        reviews: 145,
        img: "/product.png",
    },

    {
        id: 3,
        name: "Dry Dog Food",
        price: 500,
        rating: 4,
        reviews: 145,
        img: "/product.png",
    }, {
        id: 3,
        name: "jR,Zoom Soccer Cleats",
        price: 500,
        rating: 4,
        reviews: 145,
        img: "/product.png",
    }, {
        id: 3,
        name: "GpIT Shooter USB GAMEPAD",
        price: 600,
        rating: 4,
        reviews: 545,
        img: "/product.png",
    }, {
        id: 3,
        name: "Quilted Sotin Jocket",
        price: 660,
        rating: 4,
        reviews: 245,
        img: "/product.png",
    },
];
export default function Home() {
    return (
        <div className="home">
            {/* HERO SECTION */}
            <div className="hero-section">

                {/* Sidebar */}
                <div className="sidebar">
                    <ul>
                        <li>Woman’s Fashion</li>
                        <li>Men’s Fashion</li>
                        <li>Electronics</li>
                        <li>Home & Lifestyle</li>
                        <li>Medicine</li>
                        <li>Sports & Outdoor</li>
                        <li>Baby’s & Toys</li>
                        <li>Groceries & Pets</li>
                        <li>Health & Beauty</li>
                    </ul>
                </div>

                {/* Hero Main */}
                <section className="hero-main">
                    <div className="hero-text">
                        <h4>iPhone 14 Series</h4>
                        <h1>
                            Up to 10% <br /> off Voucher
                        </h1>
                        <button className="shop-btn">Shop Now</button>
                    </div>

                    <div className="hero-image">
                        <img src="/mnn.png" alt="iPhone" />
                    </div>
                </section>
            </div>
       
   

            {/* FLASH SALES */}
            <section className="flash-sales">
                <div className="section-header">
                    <h2>Flash Sales</h2>
                </div>

                <div className="products">
                    {flashProducts.map((product) => (
                        <div className="product-card" key={product.id}>
                            <div className="discount">-{product.discount}%</div>
                            <img src={product.img} alt={product.name} />
                            <h4>{product.name}</h4>
                            <p className="price">
                                ${product.price} <span>${product.oldPrice}</span>
                            </p>
                            <button>Add To Cart</button>
                        </div>
                    ))}
                </div>
            </section>

            {/* CATEGORIES */}
            <section className="categories">
                <h6>Categories</h6>
                <h2>Browse By Category</h2>

                <div className="category-grid">
                    {categories.map((cat, index) => (
                        <div className="category-card" key={index}>
                            <div className="icon">{cat.icon}</div>
                            <p>{cat.name}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* BEST SELLING */}
            <section className="best-selling">
                <div className="section-header">
                    <h2>Best Selling Products</h2>
                    <button className="view-btn">View All</button>
                </div>

                <div className="products">
                    {[1, 2, 3, 4].map((item) => (
                        <div className="product-card" key={item}>
                            <img src="/monitor.png" alt="product" />
                            <h4>Premium Item</h4>
                            <p className="price">$250</p>
                            <button>Add To Cart</button>
                        </div>
                    ))}
                </div>
            </section>

            {/* MUSIC HERO SECTION */}
            <section className="music-hero">
                <div className="hero-container">

                    <div className="hero-left">
                        <p className="category">Categories</p>
                        <h1>
                            Enhance Your <br />
                            Music Experience
                        </h1>

                        <div className="countdown">
                            <div className="time-box">
                                <h3>23</h3>
                                <p>Hours</p>
                            </div>
                            <div className="time-box">
                                <h3>05</h3>
                                <p>Days</p>
                            </div>
                            <div className="time-box">
                                <h3>59</h3>
                                <p>Minutes</p>
                            </div>
                            <div className="time-box">
                                <h3>35</h3>
                                <p>Seconds</p>
                            </div>
                        </div>

                        <button className="buy-btn">Buy Now!</button>
                    </div>

                    <div className="hero-right">
                        <img src="/bbb.png" alt="product" />
                    </div>

                </div>
            </section>

            {/* EXPLORE PRODUCTS */}
            <section className="section">
                <h2 className="title">Explore Our Products</h2>

                <div className="product-container">
                    {products.map((item) => (
                        <div className="card" key={item.id}>
                            <img src={item.img} alt={item.name} />
                            <button className="cart-btn">Add To Cart</button>
                            <h3>{item.name}</h3>
                            <p className="price">${item.price}</p>
                            <p className="rating">
                                ⭐⭐⭐⭐☆ ({item.reviews})
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            {/* NEW ARRIVAL */}
            <section className="arrival-section">
                <h2 className="section-title">New Arrival</h2>

                <div className="arrival-grid">
                    <div className="arrival-card big">
                        <img src="/ps5.png" alt="ps5" />
                        <div className="overlay">
                            <h3>PlayStation 5</h3>
                            <p>Black and White version of the PS5 coming out on sale.</p>
                            <button>Shop Now</button>
                        </div>
                    </div>

                    <div className="right-grid">
                        <div className="arrival-card">
                            <img src="/women.png" alt="women" />
                            <div className="overlay">
                                <h3>Women's Collections</h3>
                                <button>Shop Now</button>
                            </div>
                        </div>

                        <div className="small-grid">
                            <div className="arrival-card">
                                <img src="/speaker.png" alt="speaker" />
                                <div className="overlay">
                                    <h3>Speakers</h3>
                                    <button>Shop Now</button>
                                </div>
                            </div>

                            <div className="arrival-card">
                                <img src="/perfume.png" alt="perfume" />
                                <div className="overlay">
                                    <h3>Perfume</h3>
                                    <button>Shop Now</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SERVICES */}
            <section className="services">
                <div className="service-card">
                    <div className="icon">🚚</div>
                    <h4>FREE AND FAST DELIVERY</h4>
                    <p>Free delivery for all orders over $140</p>
                </div>

                <div className="service-card">
                    <div className="icon">🎧</div>
                    <h4>24/7 CUSTOMER SERVICE</h4>
                    <p>Friendly 24/7 customer support</p>
                </div>

                <div className="service-card">
                    <div className="icon">✔</div>
                    <h4>MONEY BACK GUARANTEE</h4>
                    <p>We return money within 30 days</p>
                </div>
            </section>

        </div>
    );
}