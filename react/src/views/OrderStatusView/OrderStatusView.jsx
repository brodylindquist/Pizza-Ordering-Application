import { useState, useEffect } from 'react'
import styles from './OrderStatusView.module.css'
import axios from 'axios'

const API_BASE_URL = 'http://localhost:9000';

export default function OrderStatusView() {
    const [orders, setOrders] = useState({
        pending: [
            {
                id: 1,
                customerName: "John Doe",
                status: "PENDING",
                total: 25.99,
                items: ["Pepperoni Pizza", "Garlic Knots"]
            },
            {
                id: 2,
                customerName: "Jane Smith",
                status: "PENDING",
                total: 18.50,
                items: ["Margherita Pizza"]
            }
        ],
        ready: [
            {
                id: 3,
                customerName: "Mike Johnson",
                status: "READY",
                total: 42.75,
                items: ["Supreme Pizza", "Buffalo Wings", "Soda"]
            }
        ],
        completed: [
            {
                id: 4,
                customerName: "Sarah Wilson",
                status: "COMPLETED",
                total: 33.25,
                completedTime: new Date().toISOString(),
                items: ["Hawaiian Pizza", "Breadsticks"]
            }
        ],
        cancelled: [
            {
                id: 5,
                customerName: "Bob Brown",
                status: "CANCELLED",
                total: 21.50,
                items: ["Veggie Pizza"]
            }
        ]
    });

    const [employeeName, setEmployeeName] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    /*HARDCODED ORDERS SINCE WE CAN'T CONNECT TO BACKEND */

    const updateOrderStatus = (orderId, newStatus) => {
        try {
            setOrders(prevOrders => {
                const newOrders = {
                    pending: [...prevOrders.pending],
                    ready: [...prevOrders.ready],
                    completed: [...prevOrders.completed],
                    cancelled: [...prevOrders.cancelled]
                };
    
                for (let status in newOrders) {
                    newOrders[status] = newOrders[status].filter(order => order.id !== orderId);
                }
    
                const order = [...prevOrders.pending, ...prevOrders.ready, 
                             ...prevOrders.completed, ...prevOrders.cancelled]
                    .find(o => o.id === orderId);
    
                if (order) {
                    const updatedOrder = { ...order, status: newStatus };
                    switch (newStatus) {
                        case 'PENDING':
                            newOrders.pending.push(updatedOrder);
                            break;
                        case 'READY':
                            newOrders.ready.push(updatedOrder);
                            break;
                        case 'COMPLETED':
                            updatedOrder.completedTime = new Date().toISOString();
                            newOrders.completed.push(updatedOrder);
                            break;
                        case 'CANCELLED':
                            newOrders.cancelled.push(updatedOrder);
                            break;
                    }
                }
    
                return newOrders;
            });
        } catch (err) {
            setError('Failed to update order status');
            console.error('Error updating order:', err);
        }
    };
    
    const handleCancelOrder = (orderId) => {
        updateOrderStatus(orderId, 'CANCELLED');
    }

  /*   useEffect(() => {
       // getAllOrders();
    }, []);

    async function getAllOrders() {
        try {
            setLoading(true);
            const [pendingRes, readyRes, completedRes] = await Promise.all([
                axios.get(`${API_BASE_URL}/Pizzas/pending`),
                axios.get(`${API_BASE_URL}/Pizzas/readySales`),
                axios.get(`${API_BASE_URL}/Pizzas/completedSales`)
            ]);
            setOrders({
                pending: pendingRes.data,
                ready: readyRes.data,
                completed: completedRes.data,
                cancelled: []
            });
        } catch (error) {
            setError('Failed to fetch orders');
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    }

    async function updateOrderStatus(orderId, newStatus) {
        try {
            await axios.put(`${API_BASE_URL}/Pizzas/updateStatus/${orderId}`, {
                status: newStatus
            });
            await getAllOrders();
        } catch (error) {
            setError('Failed to update order status');
            console.error('Error updating order:', error); 
        }
    }

    async function handleCancelOrder(saleId) {
        if (!window.confirm('Are you sure you want to cancel this order?'))
            return;
        try {
            await axios.put(`${API_BASE_URL}/Pizzas/${saleId}/cancel`);
            await getAllOrders();
        } catch (error) {
            setError('Failed to cancel order');
            console.error('Error cancelling order:', error);
        }
    } */

    /* if (loading)
        return <div>Loading Orders...</div>;
    if (error)
        return <div className={styles.error}>{error}</div>; */
    
    return (
        <div className={styles.container}>
            <header>
                <h1>Hi {employeeName}!</h1>
            </header>

            <div className={styles.ordersGrid}>
                <div className={styles.activeSection}>
                    <h2>Active Orders</h2>
                    <div className={styles.ordersList}>
                        {[...orders.pending, ...orders.ready].map(order => (
                            <div key={order.id} className={styles.orderCard}>
                                <div className={styles.orderInfo}>
                                    <h3>Order #{order.id}</h3>
                                    <p>{order.customerName}</p>
                                    <p>Status: {order.status}</p>
                                    <p>Total: ${order.total}</p>
                                </div>
                                <div className={styles.orderActions}>
                                    <select
                                        onChange={(event) => updateOrderStatus(order.id, event.target.value)}
                                        value={order.status}
                                    >
                                        <option value="PENDING">Pending</option>
                                        <option value="READY">Ready</option>
                                        <option value="COMPLETED">Completed</option>
                                        <option value="CANCELLED">Cancelled</option>
                                    </select>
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
                <div className={styles.completedSection}>
                    <h2>Completed Orders</h2>
                    <div className={styles.ordersList}>
                        {orders.completed.map(order => (
                            <div key={order.id} className={styles.orderCard}>
                                <h3>Order #{order.id}</h3>
                                <p>{order.customerName}</p>
                                <p>Completed: {new Date(order.completedTime).toLocaleString()}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );


}