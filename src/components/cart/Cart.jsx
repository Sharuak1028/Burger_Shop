import React, { useContext } from 'react';
import { OrderContext } from '../myOrders/OrderContext';
import { Link, useNavigate } from 'react-router-dom';
import '../../styles/cart.scss';

const Cart = () => {
    const { cartItems, updateCartItem, removeCartItem } = useContext(OrderContext);
    const navigate = useNavigate();

    const calculateSubtotal = () => {
        return cartItems.reduce((total, item) => total + (item.price * item.quantity), 0);
    };

    return (
        <div className="cart-page-container">
            <div className="cart-content-wrapper">
                <h1 className="cart-heading">Your Cart</h1>
                <div className="cart-grid">
                    <div className="cart-items-container">
                        {cartItems.length === 0 ? (
                            <div className="empty-cart-message">
                                <p>Your cart is empty.</p>
                                <button onClick={() => navigate('/menu')} className="go-to-menu-button">
                                    Browse Menu
                                </button>
                            </div>
                        ) : (
                            cartItems.map(item => (
                                <div key={item.id} className="cart-item">
                                    <div className="item-details">
                                        <img src={item.img} alt={item.title} className="item-image" />
                                        <div className="item-info">
                                            <h2 className="item-title">{item.title}</h2>
                                            <p className="item-price">₹{item.price.toFixed(2)}</p>
                                        </div>
                                    </div>
                                    <div className="item-actions">
                                        <div className="quantity-control">
                                            <button onClick={() => updateCartItem(item.id, item.quantity - 1)}>-</button>
                                            <span>{item.quantity}</span>
                                            <button onClick={() => updateCartItem(item.id, item.quantity + 1)}>+</button>
                                        </div>
                                        <button onClick={() => removeCartItem(item.id)} className="remove-item-button">
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>

                    <div className="order-summary-container">
                        <h2 className="summary-heading">Order Summary</h2>
                        <div className="summary-row">
                            <span className="summary-label">Subtotal</span>
                            <span className="summary-value">₹{calculateSubtotal().toFixed(2)}</span>
                        </div>
                        <div className="summary-row">
                            <span className="summary-label">Shipping</span>
                            <span className="summary-value">₹00.00</span>
                        </div>
                        <div className="summary-divider"></div>
                        <div className="summary-row total-row">
                            <span className="summary-label">Total</span>
                            <span className="summary-value">₹{(calculateSubtotal() + 0).toFixed(2)}</span>
                        </div>
                        <Link to="/shipping" className="checkout-button" disabled={cartItems.length === 0}>
                            Proceed to Checkout
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;