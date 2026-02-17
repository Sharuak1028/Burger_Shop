import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const DropdownMenu = ({ navigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMenuItemClick = (path) => {
    setIsMenuOpen(false);
    navigate(path);
  };

  const navLinks = [
    { name: 'Login', path: '/login' },
    { name: 'Orders', path: '/myorders' },
    { name: 'Cart', path: '/cart' }
  ];

  return (
    <div className="dropdown-container">
      <button
        type="button"
        className="dropdown-toggle-button"
        onClick={handleToggle}
        aria-expanded={isMenuOpen}
      >
        Menu
      </button>
      
      {isMenuOpen && (
        <ul className="dropdown-menu-list">
          {navLinks.map((link, index) => (
            <li key={index} className="dropdown-item-list">
              <button
                type="button"
                className="dropdown-item-button"
                onClick={() => handleMenuItemClick(link.path)}
              >
                {link.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default DropdownMenu;