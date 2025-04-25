import { useState, useEffect } from "react";

import Notification from "../../components/Notification/Notification";

import MenuIngredientService from "../../services/MenuIngredientService";
import styles  from './CustomPizza.module.css';


export default function CustomPizza(menuIngredients, onAddToCart) {
  

  

  

  const [customIngredient, setCustomIngredient] = useState([]);
  

  const handleIngredientAdd = (ingredientId) => {
    setCustomIngredient(prev => {
      const isSelected = prev.selectedIngredients.includes(ingredientId);
      const newIngredients = isSelected
      ? prev.selectedIngredients.filter(id => id !== ingredientId)
      : [...prev.selectedIngredients, ingredientId ];
      
      return {...prev, selectedIngredients:newIngredients};
    });

  };



 const handleSubmit= () => {
      const customPizzaToAdd = {
        ...customIngredient, 
        ingredient: customIngredient.selectedIngredients
      };
      onAddToCart(customPizzaToAdd);

    };

 

  
  


 
 

  return (
    <div id="view-menu" className={styles.CustomPizza}>
      <h3>create your custom pizza</h3>

      <div className={styles.optionSection}>
        <label>
          Size:
        </label>
        <select value= {customIngredient.size}
          onChange={(e) => setCustomIngredient({...customIngredient, size: e.target.value}) }
        >
          <option value="S">Small</option>
          <option value="M">Medium</option>
          <option value="L">Large</option>
        </select>
      </div>

  

      <div className={styles.customPizzaIngredients}>
        <h4>choose your toppings: </h4>
        {customIngredient.map(ingredient => (
          <label key={ingredient.id} className={styles.customPizzaLabel}>
           
            <input  
            type="checkbox"
            checked={customIngredient.selectedIngredients.includes(ingredient.id)}
             onChange={()=> handleIngredientAdd(ingredient.id)}
            />
            {ingredient.name}
            {ingredient.price}
          </label>
          
        ))}
  <button
              
              className={`btn-primary ${styles.customPizzaButton}`}
              onClick={ handleSubmit} 
              >
              add custom pizza to cart
            </button>
      </div>
    </div>
  );
}