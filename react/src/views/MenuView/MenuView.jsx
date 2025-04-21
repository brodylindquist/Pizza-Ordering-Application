import { useState, useEffect } from 'react';
import styles from './MenuView.module.css';
import Notification from '../../components/Notification/Notification';

import axios  from 'axios';

export default function MenuView() {
    
    const [menuItems, setMenuItems] = useState([]);
 
    const [notification, setNotification] = useState(null);

        //https://medium.com/software-development-turkey/using-async-await-with-axios-edf8a0fed4b1

   
    /* populateMenuPage(() => {
        // Requests a Array of items to populate the menu page
        // displayedItems should contain x amount of item models
        // ** Starting with a single item in the array which is Pepperoni Pizza w id of 1"

        const displayedItems = [{ id: 1, name: 'Pepperoni Pizza', type: 'PIZZA', size: 'LARGE', additions: 'PEPPERONI, CHEESE, TOMATO_SAUCE', price: 16 }];

        // runs through x items on page or specials etc to frontload what menu shows
        // ** Currently only holding Pizza as Proof of connection

        if (!displayedItems) {
            displayedItems.forEach(element => {
                displayedItems.push(

                    <div key={displayedItems.index}>
                        {displayedItems[0]}
                        <h3>
                            {displayedItems[0].item_Name}
                        </h3>

                    </div>
                );
            });

            // Return items

            return axios.post("/menu", displayedItems);
        }



    }) */

   
    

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
