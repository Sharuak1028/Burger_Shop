import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { OrderContext } from '../myOrders/OrderContext';
import '../../styles/menu.scss';

const MenuPage = () => {
    const navigate = useNavigate();
    const { products, addToCart } = useContext(OrderContext);
    const [showPopup, setShowPopup] = useState(false);
    const [selectedProductTitle, setSelectedProductTitle] = useState(null);

    const handleAddToCart = (product) => {
        addToCart(product.id);
        setSelectedProductTitle(product.title);
        setShowPopup(true);
        setTimeout(() => {
            setShowPopup(false);
        }, 1500);
    };

    return (
        <div className="menu-page-container">
            <div className="content-container">
                <h1 className="page-heading">Our Culinary Creations</h1>
                <div className="product-grid">
                    {products && products.length > 0 ? (
                        products.map(product => (
                            <div key={product.id} className="product-card">
                                <img src={product.img} alt={product.title} className="product-image" />
                                <h2 className="product-title">{product.title}</h2>
                                <p className="product-description">{product.description}</p>
                                <p className="product-price">₹{product.price}</p>
                                <button
                                    onClick={() => handleAddToCart(product)}
                                    className="add-to-cart-button"
                                >
                                    Add to Cart
                                </button>
                            </div>
                        ))
                    ) : (
                        <p>Loading menu...</p>
                    )}
                </div>
            </div>
            {showPopup && (
                <div className="popup animate-fade-in-up">
                    <p>"{selectedProductTitle}" added to cart!</p>
                </div>
            )}
        </div>
    );
};

export default MenuPage;
