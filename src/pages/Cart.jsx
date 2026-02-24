import "./Cart.css";

export default function Cart() {
    return (
        <div className="cart-page">

            <div className="breadcrumb">
                Home / <span>Cart</span>
            </div>

            <div className="cart-container">

                {/* Cart Table */}
                <div className="cart-table">

                    <div className="cart-header">
                        <p>Product</p>
                        <p>Price</p>
                        <p>Quantity</p>
                        <p>Subtotal</p>
                    </div>

                    {/* Item 1 */}
                    <div className="cart-item">
                        <div className="product-info">
                            <img src="/Framen.png" alt="monitor" />
                            <span>LCD Monitor</span>
                        </div>
                        <p>$650</p>
                        <input type="number" defaultValue="1" min="1" />
                        <p>$650</p>
                    </div>

                    {/* Item 2 */}
                    <div className="cart-item">
                        <div className="product-info">
                            <img src="/nnn.png" alt="gamepad" />
                            <span>H1 Gamepad</span>
                        </div>
                        <p>$550</p>
                        <input type="number" defaultValue="2" min="1" />
                        <p>$1100</p>
                    </div>

                    <div className="cart-buttons">
                        <button className="return-btn">Return To Shop</button>
                        <button className="update-btn">Update Cart</button>
                    </div>
                </div>

                {/* Cart Total */}
                <div className="cart-summary">
                    <h3>Cart Total</h3>

                    <div className="summary-row">
                        <span>Subtotal:</span>
                        <span>$0</span>
                    </div>

                    <div className="summary-row">
                        <span>Shipping:</span>
                        <span>Free</span>
                    </div>

                    <div className="summary-row total">
                        <span>Total:</span>
                        <span>$0</span>
                    </div>

                    <button className="checkout-btn">
                        Proceed to checkout
                    </button>
                </div>
            </div>

            {/* Coupon Section */}
            <div className="coupon-section">
                <input type="text" placeholder="Coupon Code" />
                <button className="coupon-btn">Apply Coupon</button>
            </div>

        </div>
    );
}