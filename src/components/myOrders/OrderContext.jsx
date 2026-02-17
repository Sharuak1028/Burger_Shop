import React, { createContext, useState } from 'react';

// Create the context
export const OrderContext = createContext();

// Create the provider component
const OrderContextProvider = ({ children, products }) => {
    // The cart state is managed as an array of objects
    const [cartItems, setCartItems] = useState([]);

    const addToCart = (productId) => {
        setCartItems(prevItems => {
            const existingItem = prevItems.find(item => item.id === productId);

            if (existingItem) {
                return prevItems.map(item =>
                    item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
                );
            } else {
                // Find the full product object from the products array
                const productToAdd = products.find(p => p.id === productId);
                if (productToAdd) {
                    return [...prevItems, { ...productToAdd, quantity: 1 }];
                }
                return prevItems;
            }
        });
    };

    const updateCartItem = (productId, newQuantity) => {
        setCartItems(prevItems =>
            prevItems.map(item =>
                item.id === productId ? { ...item, quantity: newQuantity } : item
            )
        );
    };

    const removeCartItem = (productId) => {
        setCartItems(prevItems => prevItems.filter(item => item.id !== productId));
    };

    // The context value now includes the products array
    const contextValue = {
        products,
        cartItems,
        addToCart,
        updateCartItem,
        removeCartItem,
    };

    return (
        <OrderContext.Provider value={contextValue}>
            {children}
        </OrderContext.Provider>
    );
};

export default OrderContextProvider;