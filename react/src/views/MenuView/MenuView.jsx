import { useState, useEffect } from "react";
import styles from "./MenuView.module.css";
import Notification from "../../components/Notification/Notification";
import SideCart from "../../components/SideCart/SideCart";
import MenuItemService from "../../services/MenuItemService";
import MenuIngredientService from "../../services/MenuIngredientService";
import CustomPizza from "../../components/CustomPizza/CustomPizza";

export default function MenuView() {
  const [menuItems, setMenuItems] = useState([]);

  const [notification, setNotification] = useState(null);

  const [menuIngredients, setMenuIngredients] = useState([]);

  const [isCartVisible, setIsCartVisible] = useState(false);

  const [cartItems, setCartItems] = useState([]);

  const toggleCart = () => {
    setIsCartVisible(!isCartVisible);
  };

  function handleAddToCart(item) {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (cartItems) => cartItems.id === item.id
      );
      let updatedCart;
      if (existingItem) {
        updatedCart = prevItems.map((cartItems) =>
          cartItems.id === item.id ?
            { ...cartItems, quantity: cartItems.quantity + 1 }
            : cartItems
        );
      } else {
        updatedCart = [...prevItems, { ...item, quantity: 1 }];
      }
      localStorage.setItem('cart', JSON.stringify(updatedCart));
      return updatedCart;
    });
    setIsCartVisible(true);
    setNotification({
      message: `Added ${item.name} to cart`,
      type: 'success'
    });
 }

  function handleUpdateQuantity(itemId, newQuantity) {
    setCartItems((prevItems) => {
      const updatedCart = prevItems.map((item) =>
        item.id === itemId ? { ...item, quantity: newQuantity }
          : item
      )
        .filter((item) => item.quantity > 0);
      localStorage.setItem('cart', JSON.stringify(updatedCart));
      return updatedCart;
    });
  }
  
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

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
      <button
        className={styles.cartToggle}
        onClick={toggleCart}
      >
        View Cart ({cartItems.length})
      </button>
      <h2 className={styles.menuTitle}> Our Menu</h2>

      <Notification
        notification={notification}
        clearNotification={() => setNotification(null)}
      />

      <SideCart
        cartItems={cartItems}
        isVisible={isCartVisible}
        onUpdateQuantity={handleUpdateQuantity}
        onClose={()=> setIsCartVisible(false)}
      />

      <CustomPizza
        menuIngredients={menuIngredients}
        onAddToCart={handleAddToCart}
        cartItems={cartItems}
        isVisible={isCartVisible}
      />

      <div className={styles.menuGrid}>
        {menuItems.map((item) => (
          <div key={item.id} className={styles.menuCard}>
            <img src={"./src/assets/images/" + item.img} alt={item.name} className={styles.menuImage}/>
            <h3>{item.name}</h3>
            <p>{item.type}</p>
            <p>{item.size}</p>
            <p>{item.additions}</p>
            <p className={styles.price}>${item.itemPrice}</p>
            <button
              type="button"
              className={`btn-primary ${styles.menuOrderButton}`}
              onClick={() => handleAddToCart(item)}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
