import { useState, useEffect } from 'react';
import styles from './MenuView.module.css';
import Notification from '../../components/Notification/Notification';
import MenuItemService from '../../services/MenuItemService';
import axios  from 'axios';

export default function MenuView() {
    
    const [menuItems, setMenuItems] = useState([]);
    const [notification, setNotification] = useState(null);


    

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
