import React from 'react';
import bgImage from '../../assets/bg.jpg';
import bgSvg from '../../assets/burger3.png';
import burger1 from '../../assets/burger1.png';

const AboutPage = () => {
  return (
    <div className="about-page-container">
      <div className="about-header">
        <h1 className="about-heading">Our Story</h1>
        <p className="about-intro">
          More than just burgers, it's a legacy.
        </p>
      </div>

      <div className="about-content">
        <div className="about-section">
          <div className="text-content">
            <h2 className="section-title">The Burger Bistro Philosophy</h2>
            <p className="section-text">
              At Burger Bistro, we believe in the simple power of a great burger. It's more than just a meal; it's a moment of pure, delicious satisfaction. Our journey began with a single mission: to craft the perfect burger using only the finest, freshest, and most flavorful ingredients. We're not about fast food; we're about quality food, made with passion and served with a smile.
            </p>
          </div>
          <div className="image-container animate-fade-in-right">
            <img 
              src={bgImage} 
              alt="A chef carefully preparing a gourmet burger" 
              className="about-image" 
            />
          </div>
        </div>
        
        <div className="about-section reverse-layout">
          <div className="text-content">
            <h2 className="section-title">Our Commitment to Quality</h2>
            <p className="section-text">
              From the juicy, locally-sourced beef to our freshly baked buns, every element of our burgers is chosen with care. We partner with local farmers and suppliers to ensure our produce is at its peak, and our sauces are all homemade, a testament to our dedication to flavor. We’re passionate about every detail, because we know that’s what makes the difference between a good burger and an unforgettable one.
            </p>
          </div>
          <div className="image-container animate-fade-in-left">
            <img 
              src={bgSvg}
              alt="Fresh, high-quality ingredients laid out on a table" 
              className="about-image" 
            />
          </div>
        </div>

        <div className="about-section">
          <div className="text-content">
            <h2 className="section-title">Join Our Family</h2>
            <p className="section-text">
              We started as a small, family-run kitchen and we still hold those values close. Every customer who walks through our doors is a part of our extended family. Whether you're a first-time visitor or a long-time regular, we're dedicated to providing you with a dining experience that is warm, welcoming, and, most importantly, delicious.
            </p>
          </div>
          <div className="image-container animate-fade-in-right">
            <img 
              src={burger1} 
              alt="People enjoying a meal together at a restaurant" 
              className="about-image" 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;