import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import '../../styles/orderDetails.scss';

const fetchOrderDetails = (orderId) => {
    const allOrders = {
        'ORD001': { id: 'ORD001', date: '2024-05-20', total: 750, items: [{ title: 'Classic Burger', qty: 2, price: 300 }] },
        'ORD002': { id: 'ORD002', date: '2024-05-18', total: 450, items: [{ title: 'Cheeseburger', qty: 1, price: 450 }] },
        'ORD003': { id: 'ORD003', date: '2024-05-15', total: 900, items: [{ title: 'Veggie Burger', qty: 1, price: 400 }, { title: 'Soda', qty: 2, price: 100 }, { title: 'Fries', qty: 2, price: 150 }] },
    };
    return allOrders[orderId];
};

const OrderDetailsPage = () => {
    const { orderId } = useParams();
    const navigate = useNavigate();
    const [order, setOrder] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            const fetchedOrder = fetchOrderDetails(orderId);
            setOrder(fetchedOrder);
            setIsLoading(false);
        }, 500);
    }, [orderId]);

    if (isLoading) {
        return <div className="loading-container">Loading order details...</div>;
    }

    if (!order) {
        return <div className="error-message">Order not found.</div>;
    }

    return (
        <div className="order-details-container">
            <h1 className="page-heading">Order #{order.id}</h1>
            <p className="order-date">Date: {order.date}</p>
            <div className="order-items-list">
                {order.items.map((item, index) => (
                    <div key={index} className="order-item-detail">
                        <span className="item-name">{item.title}</span>
                        <span className="item-quantity">x {item.qty}</span>
                        <span className="item-price">₹{item.price * item.qty}</span>
                    </div>
                ))}
            </div>
            <div className="order-summary-details">
                <div className="summary-row">
                    <span className="summary-label">Subtotal:</span>
                    <span className="summary-value">₹{order.total}</span>
                </div>
                <div className="summary-row">
                    <span className="summary-label">Shipping:</span>
                    <span className="summary-value">₹50</span>
                </div>
                <div className="summary-divider"></div>
                <div className="summary-row total-row">
                    <span className="summary-label">Total:</span>
                    <span className="summary-value">₹{order.total + 50}</span>
                </div>
            </div>
            <button onClick={() => navigate('/myorders')} className="back-button">
                Back to My Orders
            </button>
        </div>
    );
};

export default OrderDetailsPage;