import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './SideCart.module.css';


export default function SideCart({isVisible, cartItems, onUpdateQuantity, onClose}) {
    const calculateTotal = () => {
        return cartItems.reduce((total, item) => total + (item.itemPrice * item.quantity), 0).toFixed(2);
    };
    
    function hanldeClickOutside(event) {
        const sideCart = document.querySelector(`.${styles.sideCart}`);
    
        if (sideCart && !sideCart.contains(event.target)) {
          onClose();
        }
      }

    return (
        <>
            {isVisible && (
                <div className={styles.overlay} onClick={onClose}></div>
            )}
            <div className={`${styles.sideCart} ${isVisible ? styles.visible : ''}`}>
            <h2>Your Order</h2>
            {cartItems.length === 0 ? ( 
                <p>Your cart is empty</p>
            ) : (
                    <>
                        {cartItems.map((item) => (
                            <div key={item.id} className={styles.cartItem}>
                                <img src={"./src/assets/images/" + item.img} alt={item.name} className={styles.menuImage}/>
                            <div className={styles.itemDetails}>
                                    <h3>{item.name}</h3>
                                    <p>${item.itemPrice}</p>
                                    <select
                                        value={item.quantity}
                                        onChange={(e) =>{const newQuantity = parseInt(e.target.value);
                                        onUpdateQuantity(item.id, newQuantity)
                                        }}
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
                        <div className={styles.footer}>
                            <p className={styles.total}>Total: ${calculateTotal()}</p>
                            <Link to='/checkout' className={styles.checkOutButton} onClick={hanldeClickOutside}>
                                Proceed to Checkout
                            </Link>
                        </div>
                    </>
            )}
        </div>
        </>
    );
}