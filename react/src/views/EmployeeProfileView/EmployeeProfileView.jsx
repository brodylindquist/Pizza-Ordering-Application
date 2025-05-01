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
  const [price, setPrice] = useState("");
  const [name, setName] = useState("");
  const [type, setType] = useState("");
  const [selectedIngredients, setSelectedIngredients] = useState("");
  const [availableIngredients, setAvailableIngredients] = useState([]);
  const [pizzaOptions, setPizzaOptions] = useState([]);
  const [specialtyPizza, setSpecialtyPizza] = useState([]);

  const itemTypes = ["Pizza", "Sides", "Drinks", "Crust", "Sauce"];

  // [1,2,3,4]
  function handleSubmit(event) {
    event.preventDefault();

    if (name && type && selectedIngredients.length > 0 && price) {
      MenuItemService.addMenuItem({
        type,
        name,
        ingredients: selectedIngredients,
        itemPrice: 10.00,
      })
        .then(() => {
          setName("");
          setType("");
          setSelectedIngredients([]);
          setItemPrice();
          navigate("/employeeProfile");
        })
        .catch((error) => {
          const message =
            error.response?.data?.message || "Item creation failed.";
        });
    }
  }

  function ingredientSelection(ingredientId){
    const currentSelected = [...selectedIngredients];
    const index = currentSelected.indexOf(ingredientId);
      if (index === -1) {
        currentSelected.push(ingredientId);
      } else {
        currentSelected.splice(index, 1);
      }
      setSelectedIngredients(currentSelected);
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
        setSpecialtyPizza(response.data);
      })
      .catch(() => {
        console.log("Failed to load Specialty Pizzas.");
      });
  }, []);


  
  function togglePizzaAvailability(id) {
    MenuItemService.updateSpecialtyPizzas(id).then(() => {
      return MenuItemService.getSpecialtyPizzas();

    }).then((response) => {
      setSpecialtyPizza(response.data);
    })

  }

  function toggleIngredientAvailability(id) {
    if(MenuIngredientService.activateMenuIngredient(id).active){
       MenuIngredientService.activateMenuIngredient(id).then(()=> {
        return MenuIngredientService.getAllMenuIngredients();
      }).then((response) => {
        setAvailableIngredients(response.data);
    })
    }else{
      MenuIngredientService.deactivateMenuIngredient(id).then(()=> {
        return MenuIngredientService.getAllMenuIngredients();
      }).then((response) => {
        setAvailableIngredients(response.data);
    })

  }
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
              {itemTypes.map((itemType) => (
                <button
                  key={itemType}
                  type="button"
                  className={`${styles.typeButton} ${
                    type === itemType ? styles.selected : ""
                  }`}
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
              {availableIngredients.map((ingredient) => (
                <button
                  key={ingredient.id}
                  type="button"
                  className={`${styles.ingredientButton} ${  // on phone, Think we could change color of button depending on if active or deactive? if easy*******
                    selectedIngredients.includes(ingredient.id)
                      ? styles.selected
                      : ""
                  }`}
                  onClick={() => ingredientSelection(ingredient.id)}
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
          {specialtyPizza.map((pizza) => (
            <div key={pizza.id} className={styles.menuCard}>
              <p>{pizza.name}</p>
              <button onClick={() => togglePizzaAvailability(pizza.id)}
              className={`${styles.statusButton} ${pizza.active ? styles.activeButton : styles.inactiveButton}`}>
                {pizza.active ? 'active' : 'inactive'}
              </button>
            </div>
          ))}

          {availableIngredients.map((ingredient) => (
            <div key={ingredient.id} className={styles.menuCard}>
              <p>{ingredient.name}</p>
              <p>{ingredient.status}</p>
              <button
                onClick={() => toggleIngredientAvailability(
                  ingredient.id,
                  ingredient.active
                )}
                className={`${styles.statusButton} ${ingredient.active ? styles.activeButton : styles.inactiveButton}`}
              >
              {ingredient.active ? 'active' : 'inactive'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
