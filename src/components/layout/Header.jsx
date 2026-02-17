import React, { useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { IoIosCart } from 'react-icons/io';
import DropdownMenu from './DropdownMenu'; // Import the DropdownMenu
import { OrderContext } from '../myOrders/OrderContext';
import '../../styles/header.scss';
import '../../styles/DropdownMenu.scss';

const Header = ({ isAuthenticated }) => {
    const navigate = useNavigate();
    const { cartItems } = useContext(OrderContext);

    const totalItems = cartItems.reduce((total, item) => total + item.quantity, 0);

    return (
        <header className="header">
            <nav className="header-nav">
                <div className="logo" onClick={() => navigate('/')}>
                    Burger Bistro
                </div>
                <div className="nav-links">
                    <Link to="/" className="nav-button">Home</Link>
                    <Link to="/about" className="nav-button">About Us</Link>
                    <Link to="/contact" className="nav-button">Contact Us</Link>
                    <Link to="/cart" className="cart-icon-container">
                        <IoIosCart className="cart-icon" />
                        <span className="cart-badge animate-bounce">{totalItems}</span>
                    </Link>
                    
                    {/* This is the correct placement for the DropdownMenu */}
                    <DropdownMenu isAuthenticated={isAuthenticated} />
                </div>
            </nav>
        </header>
    );
};

export default Header;