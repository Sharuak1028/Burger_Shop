import React from 'react';
import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram } from 'react-icons/fa';
import '../../styles/footer.scss';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-col">
                    <h4 className="footer-logo">Burger Shop</h4>
                    <p className="footer-text">We are a simple and delicious burger shop. You can order food online, get it delivered quickly, and enjoy a fresh meal every time!</p>
                </div>
                <div className="footer-col">
                    <h4 className="footer-heading">Quick Links</h4>
                    <ul className="footer-list">
                        <li><Link to="/" className="footer-link">Home</Link></li>
                        <li><Link to="/menu" className="footer-link">Menu</Link></li>
                        <li><Link to="/myorders" className="footer-link">My Orders</Link></li>
                        <li><Link to="/login" className="footer-link">Login</Link></li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4 className="footer-heading">Contact Us</h4>
                    <ul className="footer-list">
                        <li><span className="footer-link">123 Burger Lane, Food City, 12345</span></li>
                        <li><span className="footer-link">Phone: 123-456-7890</span></li>
                        <li><span className="footer-link">Email: contact@burgershop.com</span></li>
                    </ul>
                </div>
                <div className="footer-col">
                    <h4 className="footer-heading">Follow Us</h4>
                    <div className="social-links">
                        <a href="https://facebook.com" className="social-link" aria-label="Facebook"><FaFacebook size={24} /></a>
                        <a href="https://instagram.com" className="social-link" aria-label="Instagram"><FaInstagram size={24} /></a>
                        <a href="https://twitter.com" className="social-link" aria-label="Twitter"><FaTwitter size={24} /></a>
                    </div>
                </div>
            </div>
            <div className="copyright">
                &copy; {new Date().getFullYear()} Burger Shop. All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;