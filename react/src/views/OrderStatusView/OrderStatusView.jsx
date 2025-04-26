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
    const [pendingOrders, setPendingOrders] = useState([]);
    const [cancelledOrders, setCancelledOrders] = useState([]);
    const [employeeName, setEmployeeName] = useState('');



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

    const handleCancelOrder = (orderId) => {
        setPendingOrders(prev => {
            const orderToCancel = prev.find(order => order.id === orderId);
            if (orderToCancel) {
                setCancelledOrders(prevCancelled => [{
                    ...orderToCancel,
                    cancelDate: new Date()
                }, ...prevCancelled]);
            }
            return prev.filter(order => order.id !== orderId);
        });
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Hi {employeeName}!</h1>
            </header>

            <div className={styles.ordersGrid}>
                <div className={styles.pendingSection}>
                    <h2>Pending Orders</h2>
                    <div className={styles.ordersList}>
                        {pendingOrders.map(order => (
                            <div key={order.id} className={styles.orderCard}>
                                <div className={styles.orderInfo}>
                                    <h3>Order #{order.id}</h3>
                                    <p>{order.customerName}</p>
                                    <p>{order.items.join(', ')}</p>
                                    <div className={styles.progressBar}>
                                        <div 
                                            className={styles.progressFill}
                                            style={{ width: `${order.progress}%` }}
                                        />
                                        <span>{order.status}</span>
                                    </div>
                                </div>
                                <div className={styles.orderActions}>
                                    <button 
                                        onClick={() => handleEditOrder(order.id)}
                                        className={styles.editButton}
                                    >
                                        Edit
                                    </button>
                                    <button 
                                        onClick={() => handleCancelOrder(order.id)}
                                        className={styles.cancelButton}
                                    >
                                        Cancel
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className={styles.cancelledSection}>
                    <h2>Cancelled Orders</h2>
                    <div className={styles.ordersList}>
                        {cancelledOrders.map(order => (
                            <div key={order.id} className={styles.orderCard}>
                                <h3>Order #{order.id}</h3>
                                <p>{order.customerName}</p>
                                <p>{order.items.join(', ')}</p>
                                <p className={styles.cancelDate}>
                                    Cancelled: {order.cancelDate.toLocaleString()}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );


}