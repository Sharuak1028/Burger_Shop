import React, { useState } from 'react';

const LoginPage = () => {
    const [isRegister, setIsRegister] = useState(false);

    const handleLogin = (e) => {
        e.preventDefault();
        console.log("Attempting to log in...");
    };

    const handleRegister = (e) => {
        e.preventDefault();
        console.log("Attempting to register...");
    };

    return (
        <div className="login-page-container">
            <div className="login-form-wrapper">
                <div className="tab-buttons">
                    <button 
                        onClick={() => setIsRegister(false)} 
                        className={`tab-button ${!isRegister ? 'active' : ''}`}
                    >
                        Login
                    </button>
                    <button 
                        onClick={() => setIsRegister(true)} 
                        className={`tab-button ${isRegister ? 'active' : ''}`}
                    >
                        Register
                    </button>
                </div>
                {!isRegister ? (
                    <form onSubmit={handleLogin} className="login-form">
                        <h2 className="login-heading">Login</h2>
                        <input type="email" placeholder="Email" required className="form-input" />
                        <input type="password" placeholder="Password" required className="form-input" />
                        <button type="submit" className="login-button">Log In</button>
                        <a href="#" className="forgot-password-link">Forgot Password?</a>
                    </form>
                ) : (
                    <form onSubmit={handleRegister} className="login-form">
                        <h2 className="login-heading">Register</h2>
                        <input type="text" placeholder="Name" required className="form-input" />
                        <input type="email" placeholder="Email" required className="form-input" />
                        <input type="password" placeholder="Password" required className="form-input" />
                        <button type="submit" className="login-button">Register</button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default LoginPage;