import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './SideCart.module.css';



export default function Sidecart({isVisible, cartItems, onUpdateQuantity}) {
    const calculateTotal = () => {
        return cartItems.reduct((total, item) => total + (item.price * item.quantity), 0);
     };

    return (
        <div className={`${styles.sideCart} ${isVisible ? styles.visible : ''}`}>
            <h2>The Saucy Slice</h2> 
            
            <div className={styles.cartItems}>
                {cartItems.map((item) => (
                    <div key={item.id} className={styles.cartItem}>
                        <div className={styles.itemDetails}>
                            <p className={styles.itemName}>{item.name}</p>
                            <p className={styles.itemPrice}>${item.price.toFixed(2)}</p>
                            <select 
                                value={item.quantity} 
                                onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value))}
                                className={styles.quantitySelect}
                            >
                                <option value="0">Remove</option>
                                <option value="1">1</option>
                                <option value="2">2</option>
                                <option value="3">3</option>
                                <option value="4">4</option>
                                <option value="5">5</option>
                            </select>
                        </div>
                    </div>
                ))}
            </div>
            <div className={styles.cartFooter}>
            <p className={styles.total}>Total: ${calculateTotal().toFixed(2)}</p>
            <Link to="/Checkout" className={styles.checkoutButton}>
                Proceed to Checkout
            </Link>

            </div>
        </div>


        

    );
}