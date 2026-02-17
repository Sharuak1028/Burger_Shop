import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../styles/orderDetails.scss';

const fetchOrders = () => {
    return [
        { id: 'ORD001', date: '2024-05-20', total: 750 },
        { id: 'ORD002', date: '2024-05-18', total: 450 },
        { id: 'ORD003', date: '2024-05-15', total: 900 },
    ];
};

const MyOrdersPage = () => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            const fetchedOrders = fetchOrders();
            setOrders(fetchedOrders);
            setIsLoading(false);
        }, 1000);
    }, []);

    if (isLoading) {
        return <div className="loading-container">Loading orders...</div>;
    }

    return (
        <div className="my-orders-container">
            <h1 className="page-heading">My Orders</h1>
            {orders.length === 0 ? (
                <div className="no-orders-message">
                    <p>You haven't placed any orders yet.</p>
                </div>
            ) : (
                <div className="orders-list">
                    {orders.map(order => (
                        <div key={order.id} className="order-card">
                            <div className="order-summary">
                                <span className="order-id">Order ID: #{order.id}</span>
                                <span className="order-date">{order.date}</span>
                                <span className="order-total">Total: ₹{order.total}</span>
                            </div>
                            <button
                                onClick={() => navigate(`/order/${order.id}`)}
                                className="view-details-button"
                            >
                                View Details
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyOrdersPage;