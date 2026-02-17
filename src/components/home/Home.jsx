import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/home.scss';

// Import your images from the assets folder
import bgImage from '../../assets/OIP.jpg';
import bgSvg from '../../assets/burger3.png';

const HomePage = () => {
    const navigate = useNavigate();

    return (
        <div className="home-page-container">
            {/* Background image container */}
            <div 
                className="home-background-image" 
                style={{ backgroundImage: `url(${bgImage})` }} // Use the imported variable
            >
                {/* Semi-transparent overlay */}
                <div className="home-overlay"></div>
            </div>
            
            <div className="home-content">
                <div className="hero-text-container">
                    <h1 className="hero-heading animate-fade-in-down">
                        Taste the Difference
                    </h1>
                    <p className="hero-subheading animate-fade-in">
                        Crafted with passion, served with pride. Experience the most delicious burgers in town, made with fresh, locally-sourced ingredients.
                    </p>
                    <button
                        onClick={() => navigate('/menu')}
                        className="cta-button animate-pop-in"
                    >
                        Explore Our Menu
                    </button>
                </div>
                <div className="hero-image-container animate-fade-in-right">
                    <div className="burger-image-frame">
                        <img
                            src={bgSvg} // Use the imported variable
                            alt="Delicious Burger"
                            className="burger-image"
                        />
                        {/* Overlay text on the image */}
                        <div className="image-text-overlay">
                            <span className="overlay-text">Our Best Seller</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default HomePage;