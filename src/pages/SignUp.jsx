import "./SignUp.css";

function SignUp() {
    return (
         <div className="signup-container">
              <div className="signup-left">
        <img src="Side Image.png" alt="signup" />
        </div> 

            <div className="signup-right">
                <h2>Create an account</h2>
                <p>Enter your details below</p>

                <form className="signup-form">
                    <input type="text" placeholder="Name" />
                    <input type="text" placeholder="Email or Phone Number" />
                    <input type="password" placeholder="Password" />

                    <button className="create-btn">Create Account</button>
                    <button type="button" className="google-btn">
                        Sign up with Google
                    </button>

                    <p className="login-text">
                        Already have account? <span>Log in</span>
                    </p>
                </form>
            </div>
        </div>
    );
}

export default SignUp;