import "./NotFound.css";
import { Link } from "react-router-dom";

export default function NotFound() {
    return (
        <div className="notfound-container">

            {/* Breadcrumb */}
            <div className="breadcrumb">
                Home / <span>404 Error</span>
            </div>

            {/* Main Content */}
            <div className="notfound-content">
                <h1>404 Not Found</h1>
                <p>Your visited page not found. You may go home page.</p>

                <Link to="/">
                    <button className="home-btn">
                        Back to home page
                    </button>
                </Link>
            </div>

        </div>
    );
}