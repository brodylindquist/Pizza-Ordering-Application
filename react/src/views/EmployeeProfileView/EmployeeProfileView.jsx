import { useContext, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserContext } from "../../context/UserContext";
import OrderStatusView from "../OrderStatusView/OrderStatusView";
import styles from "./EmployeeProfileView.module.css";
import MenuIngredientService from "../../services/MenuIngredientService";
import MenuItemService from "../../services/MenuItemService";

export default function EmployeeProfileView() {
  const navigate = useNavigate();
  const user = useContext(UserContext);
  const [price, setPrice] = useState('');
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [selectedIngredients, setSelectedIngredients] = useState("");
  const [availableIngredients, setAvailableIngredients] = useState([]);
  const [pizzaOptions, setPizzaOptions] = useState([]);
  const [specialtyPizza, setSpecialityPizza] = useState([]);
  
  const itemTypes = ['Pizza', 'Sides', 'Drinks', 'Crust', 'Sauce'];

  
  // [1,2,3,4]
  function handleSubmit(event) {
    event.preventDefault();

    if (name && type && selectedIngredients.length > 0 && price) {
      MenuItemService.addMenuItem({
        type,
        name,
        ingredients: selectedIngredients,
        itemPrice: parseFloat(price)
      })
        .then(() => {
          setName('');
          setType('');
          setSelectedIngredients([]);
          setPrice('');
          navigate('/employeeProfile');
        })
        .catch((error) => {
          const message = error.response?.data?.message || 'Item creation failed.';
         }); 
    }
  }

  useEffect(() => {
    MenuIngredientService.getAllMenuIngredients()
      .then((response) => {
        setAvailableIngredients(response.data);
      })
      .catch((error) => {
        console.log("failed to load ingredients");
      });
    MenuItemService.getSpecialtyPizzas()
      .then((response) => {
        setSpecialityPizza(response.data);
      })
      .catch(() => {
      console.log("Failed to load Specialty Pizzas.")
    })
  }, []);

  function toggleAvailability(itemId, currentStatus) {
    const oneForAll = isSpecialty ? MenuItemService.updateSpecialtyPizzas : MenuIngredientService.updateMenuIngredients;

    oneForAll(itemId, !currentStatus)
      .then(() => {
        if (isSpecialty) {
        setSpecialityPizza()
      }
    })
  }

  return (
    <div className={styles.container}>
      <h1>User Profile</h1>
      <p>Hello, {user.username}!</p>
  
      <div className={styles.createItemSection}>
        <h2>Create New Menu Item</h2>
        <form onSubmit={handleSubmit} className={styles.createItemForm}>
          <div className={styles.formGroup}>
            <label htmlFor="name">Item Name:</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className={styles.input}
            />
          </div>

          <div className={styles.formGroup}>
            <label>Select Item Type:</label>
            <div className={styles.typeButtons}>
              {itemTypes.map(itemType => (
                <button
                  key={itemType}
                  type="button"
                  className={`${styles.typeButton} ${type === itemType ? styles.selected : ''}`}
                  onClick={() => setType(itemType)}
                >
                  {itemType}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.formGroup}>
            <label>Select Ingredients:</label>
            <div className={styles.ingredientButtons}>
              {availableIngredients.map(ingredient => (
                <button
                  key={ingredient.id}
                  type="button"
                  className={`${styles.ingredientButton} ${
                    selectedIngredients.includes(ingredient.id) ? styles.selected : ''
                  }`}
                  onClick={() => toggleIngredient(ingredient.id)}
                >
                  {ingredient.name}
                </button>
              ))}
            </div>
          </div>
          <div className={styles.formGroup}>
            <label htmlFor="name">Price:</label>
            <input
              type="number"
              id="price"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
              min="0"
              step="0.01"
              className={styles.input}
              placeholder="0.00"
            />
          </div>

          <button type="submit" className={styles.submitButton}>
            Create Item
          </button>
        </form>
        <div className={styles.mngmntSection}>
          <h2>Manage Pizza Ingredients</h2>
          {pizzaOptions.map((ingredient) => (
            <div key={ingredient.id} className={styles.itemRow}>
              <span>
                {ingredient.name}
              </span>
              <button
              onClick={toggleAvailability}>   /* toggleAvailability logic needed for it to work*/
                Mark Unavailable / Mark Available - will expand on this
              </button>
              /// Management of Pizzas down below
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
