import { useState, useEffect } from "react";

import Notification from "../../components/Notification/Notification";

import MenuIngredientService from "../../services/MenuIngredientService";

export default function CustomPizza() {
  

  const [notification, setNotification] = useState(null);

  const [menuIngredients, setMenuIngredients] = useState([]);

  const [customIngredient, setCustomIngredient] = useState([])

 function handleClick(event){
    event.preventDefault();

    if(ingredient.quantity === 0){
        setNotification(`${menuIngredients.name} is out of stock!`);
    }else{
        setCustomIngredient((prev )=>[...prev, menuIngredients]);
        setNotification(null);
    }
 }

  
  


 ;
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

  

      <div className={styles.customPizzaGrid}>
        {menuIngredients.map((ingredient, index) => (
          <div key={item.id} className={styles.customPizza1}>
           
            <h3>{ingredients.name}</h3>
            <p>{ingredients.price}</p>
            
            <button
              type="order"
              className={`btn-primary ${styles.customPizzaButton}`}
              onClick={() => handleClick(ingredient)} 
              >
              add
            </button>
            

          </div>
          
        ))}

      </div>
    </div>
  );
}