import { useState, useEffect } from "react";
import styles from "./OrderStatusView.module.css";
import SalesService from "../../services/SalesService";

export default function OrderStatusView() {
  const [employeeName, setEmployeeName] = useState("Employee");
  const [orders, setOrders] = useState([]);
  const [completedOrders, setCompletedOrders] = useState([]);
  const [error, setError] = useState(null);
  

  useEffect(() => {
    SalesService.getPendingSales()
      .then((response) => {
        setOrders(response.data);
      })
      .catch((error) => {
        console.log("Could not load orders.");
        setError("Could not load orders.");
      });
  }, []);

  useEffect(() => {
    SalesService.getCompletedSales()
      .then((response) => {
        setCompletedOrders(response.data);
      })
      .catch((error) => {
        console.log("Could not load completed orders.");
        setError("Could not load completed orders.");
      });
  }, []);

  function updateOrderStatus(orderId, newStatus) {
    SalesService.updateSaleStatus(orderId, newStatus)
      .then((response) => {
        
        SalesService.getPendingSales()
          .then((response) => {
            setOrders(response.data);
          })

          SalesService.getCompletedSales()
          .then((response) => {
            setCompletedOrders(response.data);
          })
      })
      .catch((error) => {
        console.log("Update failed.");
        setError("Failed to update order.");
      });
  }

  const handleCancelOrder = (saleId) =>{
    updateOrderStatus(saleId, 'Cancelled');
  };

  function isPickUp(address){
    if(address){
      return `address: ${address}`
    }else{
      return 'pick up'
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
          {orders.length === 0 ? (
            <p>No Active Orders</p>
          ) : (
            <div className={styles.ordersList}>
              {orders.map((order) => {
                if (order.status === "Pending" || order.status === "Ready") {
                  return (
                    <div key={order.id} className={styles.orderCard}>
                      <div className={styles.orderInfo}>
                        <h3>Order #{order.saleId}</h3>
                        <p>{order.name}</p>
                        <p>Status: {order.status}</p>
                        <p>Items: {order.items}</p>
                        <p>{isPickUp(order.address)}</p>
                      </div>
                      <div className={styles.orderActions}>
                      <select
                                        value={order.status}
                                        onChange={(e) =>{
                                          updateOrderStatus(order.saleId, e.target.value)
                                        }}
                                        
                                    >
                                        <option value="Pending">Pending</option>
                                        <option value="Ready">Ready</option>
                                        <option value="Completed">Completed</option>
                                        <option value="Cancelled">Cancelled</option>
                                        
                                        
                                    </select>
                        <button
                          onClick={() =>
                            handleCancelOrder(order.saleId)
                          }
                          className={styles.cancelButton}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  );
                } else {
                  return null;
                }
              })}
            </div>
          )}
        </div>
        <div className={styles.completedSection}>
          <h2>Completed Orders</h2>
          <div className={styles.ordersList}>
            {completedOrders.map((order) => (
              <div key={order.saleId} className={styles.orderCard}>
                <h3>Order #{order.saleId}</h3>
                <p>{order.name}</p>
              
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
