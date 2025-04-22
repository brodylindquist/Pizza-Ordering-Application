import { useState, useEffect } from 'react';
import CheckoutView from '../CheckoutView/CheckoutView';
import styles from './OrderStatusView.module.css';



export default function OrderStatusView() {

    const [orderId, setOrderId] = useState('');
    const [status, setStatus] = useState('');
    const [customerName, setCustomerName] = useState('');
    const [newOrder, setNewOrder] = useState(false);
    const [deliveryPreference, setDeliveryPreference] = useState('Delivery');
    const [orderItems, setOrderItems] = useState([]);
    const [orderTotal, setOrderTotal] = useState(0);

    const sampleOrder = {
        orderId: '12345',
        status: 'Pending',
        customerName: 'John Doe',
        deliveryPreference: 'Delivery',
        orderItems: [
            {
                name: 'Custom Pizza',
                type: 'Pizza',
                size: 'Large',
                additions: 'Extra cheese, mushrooms',
                price: 15.99
            },

            {
                name: 'Wings',
                type: 'Wings',
                size: 'Medium',
                additions: 'Buffalo sauce',
                price: 12.99
            }
        ], 
    };


    function checkOrderStatus() {
        setTimeout(() => {
            setOrderId(sampleOrder.orderId);
            setStatus(sampleOrder.status);
            setCustomerName(sampleOrder.customerName);
            setDeliveryPreference(sampleOrder.deliveryPreference);
            setOrderItems(sampleOrder.orderItems);
            setNewOrder(true);
        })

        const total = sampleOrder.orderItems.reduce(
          (sum, item) => sum + item.price,
          0
        );
        setOrderTotal(total);
    }

    return (
        <div className={styles.orderStatusContainer}>
            <h2>Order Status</h2>
            <button onClick={checkOrderStatus}>Check Order Status</button>

            {orderId && (
                <div className={styles.orderDetails}>
                    <div className={styles.orderInfo}>
                        <p>
                            <strong>
                                Customer Name: {customerName}
                            </strong>
                        </p>
                        <p>
                            <strong>
                                Status: {status}
                            </strong>
                        </p>
                        <p>
                            <strong>
                                Delivery Preference: {deliveryPreference}
                            </strong>
                        </p>

                    </div>
                    <div className={styles.orderItems}>
                        <h3>Items in Order</h3>
                        <ol>
                            {orderItems.map((item, index) => (
                                <li key={index} className={styles.menuItems}>
                                    <h4>
                                        {item.name} - {item.size} - {item.type}
                                    </h4>

                                    {item.additions.length > 0 && (
                                        <p>
                                            <strong>
                                                Additions:
                                            </strong>
                                            {item.additions.join(', ')}
                                        </p>
                                    )}
                                    <p>
                                        <strong>
                                            Total:
                                        </strong>
                                        ${item.price.toFixed(2)}
                                    </p>

                                </li>
                            ))}
                        </ol>
                    </div>
                </div>
                )}
        </div>
    )


}