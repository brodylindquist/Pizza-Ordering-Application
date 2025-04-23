import { useContext,useState } from 'react';
import { Link, useNavigate} from 'react-router-dom';
import { UserContext } from '../../context/UserContext';
import OrderStatusView from '../OrderStatusView/OrderStatusView';
import styles from './EmployeeProfileView.module.css';
import MenuIngredientService from '../../services/MenuIngredientService';
import MenuItemService from '../../services/MenuItemService';



export default function EmployeeProfileView() {
  const navigate = useNavigate();
  const user = useContext(UserContext);

  const [name, setName] = useState('');
  const [type, setType] = useState('');
  const [selectedIngredients, setSelectedIngredients] = useState('');

  // [1,2,3,4]
  function handleSubmit(event) {
    if (!name && !type){
    event.preventDefault();
    

    } else {
      const ingredient = selectedIngredients.split(',').map(s => Number(s.trim()));
      
    MenuItemService.addMenuItem({
      type,
      name,
      ingredients: ingredient,

    }).then(() =>{

      navigate('/employeeProfile');
    }).catch((error) => {
        const message = error.response?.data?.message || 'Item creation failed.';

      })
  }}

  return (
    <div>
      <h1>User Profile</h1>
      <br />
      <p>Hello, {user.username}!</p>
  
      <div>
        <h1>Orders</h1>
        <h3>Add Item to Order</h3>
        <form onSubmit={handleSubmit}>
        <div>
          <label htmlFor="name">New Item's Name</label>
          <input
            type="text"
            id="name"
            value={name}
            size="50"
            required
            onChange={(event) => setName(event.target.value)}
          />
          <label htmlFor="type">New Item's Type</label>
          <input
            type="text"
            id="type"
            value={type}
            size="50"
            required
            onChange={(event) => setType(event.target.value)}
          />
          <label htmlFor="ingredients">New Item's Ingredients</label>
          <input
            type="text"
            id="ingredients"
            value={selectedIngredients}
            size="50"
            required
            onChange={(event) => setSelectedIngredients(event.target.value)}
          />
          <button type="submit" className={`btn-primary ${styles.itemButton}`}>
          Submit
        </button>
        </div>
        </form>
        <h2>Create Item</h2>

      </div>
    </div>
  );
}