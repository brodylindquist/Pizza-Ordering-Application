import { useState, useEffect } from "react";
import styles from "./CheckoutView.module.css";
import { useNavigate } from 'react-router-dom';
import SalesService from "../../services/SalesService";
import SideCart from "../../components/SideCart/SideCart";

export default function CheckoutView() {
  const [cartItems, setCartItems] = useState([]);
  const [orderType, setOrderType] = useState("");
  const savedCart = localStorage.getItem("cart");
  const parsedCart = savedCart ? JSON.parse(savedCart) : [];
  const navigate = useNavigate();
  
  const [formData, setFormData] = useState({
       name: '' ,
        status: '',
        address: '',
        paymentInfo: '',
        item: parsedCart,
  })

   

  function handleSubmit(event) {
    event.preventDefault();

    if (parsedCart) {
      SalesService.createSale({
        name: formData.name ,
        status: "Pending",
        address: formData.address,
        paymentInfo: formData.paymentInfo,
        item: parsedCart,
      })
        .then(() => {
          setName("");
          setStatus("");
          setAddress("");
          setPayment("");
          setItems([]);
          
            
        })
        .catch((error) => {});

      
    }
    navigate('/')
    return alert('Order placed successfully!') 
  }

  function handleInputChange(event) {
    const { name, value } = event.target;
    setFormData(prevState => ({
      ...prevState, [name]: value
    })); 
  }

  function selectOrderType(type) {
    setOrderType(type);
  }

  const calculateTotal = () => {
    return parsedCart
      .reduce((total, item) => total + item.itemPrice * item.quantity, 0)
      .toFixed(2);
  };

  return (
    <div className={styles.checkoutContainer}>
      {!orderType ? (
        <div className={styles.orderTypeSelection}>
          <h2>Select Order Type</h2>
          <div className={styles.orderTypeButtons}>
            <button
              onClick={() => selectOrderType("pickup")}
              className={styles.orderTypeButton}
            >
              Pickup
            </button>
            <button
              onClick={() => selectOrderType("delivery")}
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
            {parsedCart.map((item) => (
              <div key={item.id} className={styles.cartItem}>
                <div className={styles.itemDetails}>
                  <h3>{item.name}</h3>
                  <img src={"./src/assets/images/" + item.img} alt={item.name} className={styles.menuImage}/>
                  <p>
                    ${item.itemPrice} × {item.quantity}
                  </p>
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
                name="name"
                  placeholder="Customer Name"
                  value={formData.name}
                  onChange={handleInputChange}
                required
              />
              <input type="email" name="email" placeholder="Email" required />

              {orderType === "delivery" && (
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
                      required
                    />
                    <input
                      type="text"
                      name="state"
                      placeholder="State"
                      required
                    />
                    <input type="text" name="zip" placeholder="ZIP" required />
                  </div>
                </div>
              )}

              <div className={styles.paymentSection}>
                <h2>Payment</h2>
                <input
                  type="text"
                  name="paymentInfo"
                    placeholder="Card Number"
                    value={formData.paymentInfo}
                    onChange={handleInputChange}
                  required
                />
                <input
                  type="text"
                  name="expirationDate"
                  placeholder="Expiration Date"
                  required
                />
                <input type="text" name="cv" placeholder="CV" required />
                <input type="text" name="Billing Address" placeholder="Billing Address" required />
              </div>
            </div>
            
              
           <button
           type="submit"
           className={styles.placeOrderButton}
           onClick={handleSubmit}
           >
            Place {orderType === "delivery" ? "Delivery" : "Pickup"} Order
            </button>
                          
            
          </form>
        </div>
      )}
    </div>
  );
}
