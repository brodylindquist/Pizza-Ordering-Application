import { useState, useEffect } from "react";
import styles from "./MenuView.module.css";
import Notification from "../../components/Notification/Notification";
import SideCart from '../../components/SideCart/SideCart';
import axios from "axios";
import MenuItemService from "../../services/MenuItemService";
import MenuIngredientService from "../../services/MenuIngredientService";

export default function MenuView() {
  const [menuItems, setMenuItems] = useState([]);

  const [notification, setNotification] = useState(null);

  const [menuIngredients, setMenuIngredients] = useState([]);

  const [isCartVisible, setIsCartVisible] = useState(false);

  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item) => {
    setCartItems((oldCart) => {
      const isInCart =  oldCart.some(cartItems => cartItems.id === item.id);
      if (isInCart) {
       return oldCart.map(cartItems => {
        if(cartItems.id === items.id){
          cartItems.quantity + 1;
        }else{
        
          return cartItems;
        }
       })
       
      }else{
        return updatedItem;
      }
      
    });
    setIsCartVisible(true);
  };

  


  useEffect(() => {
    MenuItemService.getAllMenuItems(menuItems)
      .then((response) => {
        setMenuItems(response.data);

        console.log(response.data);
      })
      .catch((error) => {
        console.log("failed to load items");
      }, []);
  }, []);
  useEffect(() => {
    MenuIngredientService.getAllMenuIngredients(menuIngredients)
      .then((response) => {
        setMenuIngredients(response.data);

        console.log(response.data);
      })
      .catch((error) => {
        console.log("failed to load ingredients");
      }, []);
  }, []);

  return (
    <div id="view-menu" className={styles.menuContainer}>
      <h2 className={styles.menuTitle}> Our Menu</h2>

      <Notification
        notification={notification}
        clearNotification={() => setNotification(null)}
      />

      <SideCart
      cartItems={cartItems}
        isVisible={isCartVisible}
        />

      <div className={styles.menuGrid}>
        {menuItems.map((item) => (
          <div key={item.id} className={styles.menuCard}>
            <img
              src={item.image}
              alt={item.name}
              className={styles.menuImage}
            />
            <h3>{item.name}</h3>
            <p>{item.type}</p>
            <p>{item.size}</p>
            <p>{item.additions}</p>
            <p className={styles.price}>${item.price}</p>
            <button
              type="order"
              className={`btn-primary ${styles.menuOrderButton}`}
              onClick={() => setIsCartVisible(!isCartVisible)} 
              >
              add to cart({cartItems.reduce((total, item) =>total + item.quantity, 0)})
            </button>
            

          </div>
          
        ))}

      </div>
    </div>
  );
}
