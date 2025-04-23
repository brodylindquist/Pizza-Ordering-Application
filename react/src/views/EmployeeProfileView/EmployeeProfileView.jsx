import { useContext,useState } from 'react';
import { UserContext } from '../../context/UserContext';
import OrderStatusView from '../OrderStatusView/OrderStatusView';
import styles from './EmployeeProfileView.module.css';
import MenuIngredientService from '../../services/MenuIngredientService';
import MenuItemService from '../../services/MenuItemService';



export default function EmployeeProfileView() {
  const user = useContext(UserContext);
  const [itemName, setItemName] = useState('');
  const [itemType, setItemType] = useState('');
  const [selectedIngredient, setSelectedIngredient] = useState('');
  // call all ingredients to populate the selectedIngredient into a Dropdown

  MenuItemService.addMenuItem({
    itemType,
    itemName,
    selectedIngredient,

})
.then(() => {
  setNotification({type: 'success', message: 'new item created'});

}).catch((error) => {
  const message = error.response?.data?.message || 'Item creation failed.';
  setNotification({type: 'success', message: message});
})

  return (
    <div>
      <h1>User Profile</h1>
      <br />
      <p>Hello, {user.username}!</p>
      <div>
        <h1>Orders</h1>
        <h3>Add Item to Order</h3>
        <div>
          <label htmlFor="name">New Item's Name</label>
          <input
            type="text"
            id="name"
            name={itemName}
            size="50"
          />
          <label htmlFor="type">New Item's Type</label>
          <input
            type="text"
            id="type"
            name={itemType}
            size="50"
          />
          <label htmlFor="ingredient">New Item's Ingredients</label>
          <input
            type="text"
            id="ingredient"
            name={selectedIngredient}
            size="50"
          />

        </div>
        <h2>Create Item</h2>

      </div>
    </div>
  );
}