import { useState, useEffect } from 'react';
import styles from './MenuView.module.css';
import Notification from '../../components/Notification/Notification';
import MenuItemService from '../../services/MenuItemService';
import axios  from 'axios';

export default function MenuView() {
    
    const [menuItems, setMenuItems] = useState([]);
 
    const [notification, setNotification] = useState(null);

    createMenuItem(() => {
        const tempItem = 'not found';
        const [newItemName, setNewItemName] = useState('');

        if (!newItemName){ // Should return not found if there is no newItemName
            return tempItem;

        }else{ // endpoint /pizzas/ping
            const newItem = [{id: 0,type: Pizza,name: newItemName,price: 10}]
                
            
            return axios.post("/pizza/ping",newItem);
            // expects a Item Model from server, or ping to confirm new item was sent. 
                

            


        }
        

        // item_id
        // item_name
        // item_type
        // item_price
        // item_quantity
        // item_additions/toppings

    })
    

    useEffect(() => {
        const fakeData = [
            { id: 1, name: 'Pizza', description: 'Delicious cheese pizza', price: 9.99, image: 'https://example.com/pizza.jpg' },
        ];
        setMenuItems(fakeData);
        /* MenuItemService.getAllMenuItems()
            .then((response) => {
                setMenuItems(response.data);
            })
            .catch((error) => {
                setNotification({
                    type: 'error',
                    message: "Failed to load menu."
                });
            }); */
    }, []);

    return (
        <div id='view-menu' className={styles.menuContainer}>
            <h2 className={styles.menuTitle}> Our Menu</h2>

            <Notification notification={notification} clearNotification={() => setNotification(null)} />

            <div className={styles.menuGrid}>
                {menuItems.map((item) => (
                    <div key={item.id} className={styles.menuCard}>
                        <img src={item.image} alt={item.name} className={styles.menuImage} />
                        <h3>{item.name}</h3>
                        <p>{item.description}</p>
                        <p className={styles.price}>${item.price.toFixed(2)}</p>
                    </div>
                ))}
                
            </div>
           

        </div>
    )

    

}    
