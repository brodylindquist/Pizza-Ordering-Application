import { useState, useEffect } from 'react';
import styles from './CheckoutView.module.css';
import axios from 'axios';

const API_BASE_URL = 'http://localhost:9000';

export default function CheckoutView() {
    const [cartItems, setCartItems] = useState([]);
    const [orderType, setOrderType] = useState('');
    const [formData, setFormData] = useState({
        customerName: '',
        address: '',
        city: '',
        state: '',
        zip: '',
        email: '',
        cardNumber: '',
        expirationDate: '',
        cv: '',
        billingAddress: ''
    });

    function getSavedCart() {
        const savedCart = localStorage.getItem('cart');
        console.log('Saved Cart Data:', savedCart);
        const parsedCart = savedCart ? JSON.parse(savedCart) : [];
        console.log('Parsed Cart:', parsedCart);
        return parsedCart;
    }

    useEffect(() => {
        const savedCart = getSavedCart();
        setCartItems(savedCart);
    }, []);

    function handleInputChange(event) {
        const { name, value } = event.target;
        setFormData(prevState => ({
                ...prevState,
                [name]: value
        }));
    }

    function calculateTotal() {
        console.log('Cart items:', cartItems);
        const total = cartItems.reduce((total, item) =>
            total + (item.itemPrice * item.quantity), 0).toFixed(2);
        console.log('Calculated Total:', total);
        return total;
    }

    function handleSubmit(event) {
        event.preventDefault();
        if (cartItems.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        const orderData = {
            customerName: formData.customerName,
            email: formData.email,
            address: formData.address,
            city: formData.city,
            state: formData.state,
            zip: formData.zip,
            cardNumber: formData.cardNumber,
            expirationDate: formData.expirationDate,
            cv: formData.cv,
            billingAddress: formData.billingAddress,
            orderType: orderType,
            cartItems: cartItems,
        };

        axios.post(`${API_BASE_URL}/Pizzas/createSale`, orderData)
            .then(response => {
                alert('Order placed successfully!');
                localStorage.removeItem('cart');
                setCartItems([]);
            })
            .catch(error => {
                console.error('Error creating sale:', error);
                alert('There was an issue with your order. Please try again.');
            });
    }

    function selectOrderType(type) {
        setOrderType(type);
    }

    return (
        <div className={styles.checkoutContainer}>
            {!orderType ? (
                <div className={styles.orderTypeSelection}>
                    <h2>Select Order Type</h2>
                    <div className={styles.orderTypeButtons}>
                        <button 
                            onClick={() => selectOrderType('pickup')}
                            className={styles.orderTypeButton}
                        >
                            Pickup
                        </button>
                        <button 
                            onClick={() => selectOrderType('delivery')}
                            className={styles.orderTypeButton}
                        >
                            Delivery
                        </button>
                    </div>
                </div>
            ) : (
                <div className={styles.checkoutLayout}>
                    <div className={styles.orderSummary}>
                        <h2>Order Summary ({orderType})</h2>
                            {cartItems.map(item => (                            
                               <div key={item.id} className={styles.cartItem}>
                                    <div className={styles.itemDetails}>
                                        <h3>{item.name}</h3>
                                        <p>${item.itemPrice} × {item.quantity}</p>
                                    </div>
                                </div>
 
                             ))}
                        <div className={styles.total}>
                            <h3>Total: ${calculateTotal()}</h3>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className={styles.checkoutForm}>
                        <div className={styles.section}>
                            <h2>Contact Information</h2>
                            <input
                                type="text"
                                name="customerName"
                                placeholder="Customer Name"
                                value={formData.customerName}
                                onChange={handleInputChange}
                                required
                            />
                            <input
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleInputChange}
                                required
                            />
                            
                            {orderType === 'delivery' && (
                                <div className={styles.deliverySection}>
                                    <h2>Delivery Address</h2>
                                    <input
                                        type="text"
                                        name="address"
                                        placeholder="Address"
                                        value={formData.address}
                                        onChange={handleInputChange}
                                        required
                                    />
                                    <div className={styles.cityStateZip}>
                                        <input
                                            type="text"
                                            name="city"
                                            placeholder="City"
                                            value={formData.city}
                                            onChange={handleInputChange}
                                            required
                                        />
                                        <input
                                            type="text"
                                            name="state"
                                            placeholder="State"
                                            value={formData.state}
                                            onChange={handleInputChange}
                                            required
                                        />
                                        <input
                                            type="text"
                                            name="zip"
                                            placeholder="ZIP"
                                            value={formData.zip}
                                            onChange={handleInputChange}
                                            required
                                        />
                                    </div>
                                </div>
                            )}

                            <div className={styles.paymentSection}>
                                <h2>Payment</h2>
                                <input
                                    type="text"
                                    name="cardNumber"
                                    placeholder="Card Number"
                                    value={formData.cardNumber}
                                    onChange={handleInputChange}
                                    required
                                />
                                <input
                                    type="text"
                                    name="expirationDate"
                                    placeholder="Expiration Date"
                                    value={formData.expirationDate}
                                    onChange={handleInputChange}
                                    required
                                />
                                <input
                                    type="text"
                                    name="cv"
                                    placeholder="CV"
                                    value={formData.cv}
                                    onChange={handleInputChange}
                                    required
                                />
                                <input
                                    type="text"
                                    name="billingAddress"
                                    placeholder="Billing Address"
                                    value={formData.billingAddress}
                                    onChange={handleInputChange}
                                    required
                                />
                            </div>
                        </div>

                        <button type="submit" className={styles.placeOrderButton}>
                            Place {orderType === 'delivery' ? 'Delivery' : 'Pickup'} Order
                        </button>
                    </form>
                </div>
            )}
        </div>
    );
}