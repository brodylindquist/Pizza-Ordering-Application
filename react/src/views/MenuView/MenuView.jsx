import { useState, useEffect } from 'react';
import styles from './MenuView.module.css';
import Notification from '../../components/Notification/Notification';

import axios  from 'axios';

export default function MenuView() {
    
    const [menuItems, setMenuItems] = useState([]);
 
    const [notification, setNotification] = useState(null);

    const populateMenuPage = () => {
        const displayedItems = [{
            id: 1,
            name: 'Pepperoni Pizza',
            type: 'pizza',
            size: 'large',
            additions: 'pepperoni, cheese',
            price: 16,
            image: 'src/assets/images/pep-pizza.png'
        }];

        setMenuItems(displayedItems);
    };


useEffect(() => {
    populateMenuPage();
}, []);

    

 /*        useEffect(() => {
        async function populateMenuPage() {
            try {
                
                const response = await axios.get('/menu');
                const fetchedItems = response.data;

                const displayedItems = [];
                if (fetchedItems && fetchedItems.length > 0) {
                    fetchedItems.forEach(item => {
                        displayedItems.push(item);
                    });
                }
                setMenuItems(dsiplayedItems);
            } catch (error) {
                console.error('Failed to load menu');
                setNotification('Could not load menu');
            }
        }
        populateMenuPage();
    }, []); */ 

/*     function seeMenuPage() { 
        setMenuItems(true);
         MenuItemService.getAllMenuItems()
            .then((response) => {
                setMenuItems(response.data);
            })
            .catch((error) => {
                setNotification({
                    type: 'error',
                    message: "Failed to load menu."
                });
            }); 
    } */    

    

    return (
        <div id='view-menu' className={styles.menuContainer}>
            <h2 className={styles.menuTitle}> Our Menu</h2>

            <Notification notification={notification} clearNotification={() => setNotification(null)} />

            <div className={styles.menuGrid}>
                {menuItems.map((item) => (
                    <div key={item.id} className={styles.menuCard}>
                        <img src={item.image} alt={item.name} className={styles.menuImage} />
                        <h3>{item.name}</h3>
                        <p>{item.type}</p>
                        <p>{item.size}</p>
                        <p>{item.additions}</p>
                        <p className={styles.price}>${item.price.toFixed(2)}</p>
                        <button type="order" className={`btn-primary ${styles.menuOrderButton}`}>Order!</button>
                    </div>
                ))}
                
            </div>
           

        </div>
    )



    

}    
