import { useState, useEffect } from "react";

import styles from "./CustomPizza.module.css";

import MenuIngredientService from "../../services/MenuIngredientService";

export default function CustomPizza({ menuIngredients, onAddToCart }) {
  const [ingredients, setIngredients] = useState([]);
  const [regularIngredients, setRegularIngredient] = useState([]);
  
  let price = 0;

  const [pizzaDetails, setPizzaDetails] = useState({
    size: "",
    crust: "",
    sauce: "",
    toppings: [],
  });

  function handleDropdownChange(event) {
    setPizzaDetails({
      ...pizzaDetails,
      [event.target.name]: event.target.value,
    });
    customPizzaPrice();
  }

  function handleToppingChange(toppingId) {
    setPizzaDetails((prevDetails) => ({
      ...prevDetails,
      toppings: prevDetails.toppings.includes(toppingId)
        ? prevDetails.toppings.filter((id) => id !== toppingId)
        : [...prevDetails.toppings, toppingId],
    }));
  }

  useEffect(() => {
    MenuIngredientService.getAllMenuIngredients()
      .then((response) => {
        setIngredients(response.data);
      })
      .catch((error) => {
        console.log("failed to load ingredients");
      });
  }, []);

  function neededIngredient() {
    const placeHolder = [];
    ingredients.forEach((selectedIngredient) => {
      if (selectedIngredient.type === "regular") {
        placeHolder.push(selectedIngredient);
      }
    });
    setRegularIngredient(placeHolder);
  }

  function customPizzaPrice() {
    
    if (pizzaDetails.size === "S") {
      price += 10.0;
    }
    if (pizzaDetails.size === "M") {
      price += 16.99;
    }
    if (pizzaDetails.size === "L") {
      price += 25.99;
    }
    if (pizzaDetails.crust === "Hand Tossed") {
      price += 1.5;
    }
    if (pizzaDetails.crust === "Pan") {
      price += 3.0;
    }
    if (pizzaDetails.crust === "Sauced Up") {
      price += 1.0;
    }
    if (pizzaDetails.sauce === "Stuffed") {
      price += 2.0;
    }
    if (pizzaDetails.sauce === "BBQ") {
      price += 0.5;
    }
    if (pizzaDetails.sauce === "Alfredo") {
      price += 0.5;
    }
    if (pizzaDetails.sauce === "No Sauce") {
      price += 0.0;
    }
    return price;
  }

  function customPizzaPrice(){
    
    if (pizzaDetails.size === 'S') {
      price += 10.00;
    } else if (pizzaDetails.size === 'M') {
      price += 16.99;
    } else if (pizzaDetails.size === 'L') {
      price += 25.99;
    } else if (pizzaDetails.crust === 'Hand Tossed') {
      price += 1.50;
    } else if (pizzaDetails.crust === 'Pan') {
      price += 3.00;
    } else if (pizzaDetails.crust === 'Sauced Up') {
      price += 1.00;
    } else if (pizzaDetails.sauce === 'Stuffed') {
      price += 2.00;
    } else if (pizzaDetails.sauce === 'BBQ') {
      price += .50;
    } else if (pizzaDetails.sauce === 'Alfredo') {
      price += .50;
    } else if (pizzaDetails.sauce === 'No Sauce') {
      price += 0.00;
    } return price;

  }

  function savePizza() {
    const newPizza = {
      ...pizzaDetails,
      name: 'Custom Pizza',
      type: 'Custom',
      itemPrice: customPizzaPrice(),
      img: 'custompizza.png'
    };
    onAddToCart(newPizza);
  }

  return (
    <div id="view-menu" className={styles.CustomPizza}>
      <h3>Create Your Custom Pizza</h3>

      <div className={styles.optionSection}>
        <label>Size:</label>
        <select
          name="size"
          value={pizzaDetails.size}
          onChange={handleDropdownChange}
        >
          <option value="">Select Size</option>
          <option value="S">Small: $(10)</option>
          <option value="M">Medium: $(16.99)</option>
          <option value="L">Large: $(25.99)</option>
        </select>
      </div>

      <div className={styles.optionSection}>
        <label>Crust:</label>
        <select
          name="crust"
          value={pizzaDetails.crust}
          onChange={handleDropdownChange}
        >
          <option value="">Select Crust</option>
          <option value="regular">Hand Tossed ($1.50)</option>
          <option value="thin">Pan ($3.00)</option>
          <option value="Sauced Up">Sauced Up (+$1.00)</option>
          <option value="stuffed">Stuffed (+$2.00)</option>
        </select>
      </div>

      <div className={styles.optionSection}>
        <label>Sauce:</label>
        <select
          name="sauce"
          value={pizzaDetails.sauce}
          onChange={handleDropdownChange}
        >
          <option value="">Select Sauce</option>
          <option value="tomato"> Marinara ($0.00)</option>
          <option value="bbq">BBQ (+$0.50)</option>
          <option value="alfredo">Alfredo (+$0.50)</option>
          <option value="none">No Sauce (LEAVE NOW!!!)</option>
        </select>
      </div>

      {/* Toppings Selection */}
      <div className={styles.customPizzaIngredients}>
        <h4>Choose Your Toppings:</h4>
        {menuIngredients?.map((ingredient) => (
          <label key={ingredient.id} className={styles.customPizzaLabel}>
            <input
              type="checkbox"
              checked={pizzaDetails.toppings.includes(ingredient.id)}
              onChange={() => handleToppingChange(ingredient.id)}
            />
            {ingredient.name}
            {ingredient.price > 0 && ` (+$${ingredient.price.toFixed(2)})`}
          </label>
        ))}
      </div>

      <button
        className={`btn-primary ${styles.customPizzaButton}`}
        onClick={savePizza}
        disabled={
          !pizzaDetails.size || !pizzaDetails.crust || !pizzaDetails.sauce
        }
      >
        Add Custom Pizza To Cart
      </button>
    </div>
  );
}
