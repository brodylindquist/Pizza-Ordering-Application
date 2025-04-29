import { useState, useEffect } from 'react'
import styles from './OrderStatusView.module.css'
import SalesService from '../../services/SalesService';

export default function OrderStatusView() {
    const [orders, setOrders] = useState([])
    const [readyOrders, setReadyOrders] = useState([])
    const [pendingOrders, setPendingOrders] = useState([])
    const  [completedOrders, setCompletedOrders] = useState([])
    
  

    
  useEffect(() => {
    
     SalesService.getPendingSales().then((response) => {
        setPendingOrders(response.data);

        
      })
      .catch((error) => {
        console.log("failed to load items");
      }, []);
  }, []);


  useEffect(() => {
    
    SalesService.getReadySales().then((response) => {
       setReadyOrders(response.data);

       
     })
     .catch((error) => {
       console.log("failed to load items");
     }, []);
 }, []);

 useEffect(() => {
    
    SalesService.getCompletedSales().then((response) => {
        setCompletedOrders(response.data);

       
     })
     .catch((error) => {
       console.log("failed to load items");
     }, []);
 }, [])

    const [employeeName, setEmployeeName] = useState('');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

 
    const handleCancelOrder = (orderId) => {
        updateOrderStatus(orderId, 'CANCELLED');
    }

 

    function getAllOrders() {
        try {
            setLoading(true);
            
            setOrders({
                pending: pendingOrders,
                ready: readyOrders,
                completed: completedOrders,
                cancelled: []
            });
        } catch (error) {
            setError('Failed to fetch orders');
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    }

     function updateOrderStatus(orderId, newStatus) {
        try {
            SalesService.updateOrderStatus(orderId, newStatus)
             getAllOrders();
        } catch (error) {
            setError('Failed to update order status');
            console.error('Error updating order:', error); 
        }
    }

 

    
    
    return (
        <div className={styles.container}>
            <header>
                <h1>Hi {employeeName}!</h1>
            </header>

            <div className={styles.ordersGrid}>
                <div className={styles.activeSection}>
                    <h2>Active Orders</h2>
                    <div className={styles.ordersList}>
                        {[...pendingOrders, ...readyOrders].map(order => (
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
                                        onClick={updateOrderStatus(order.id, 'CANCELLED')}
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
                        {completedOrders.map(order => (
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