import { useState, useEffect, Link } from 'react';
import styles from './SideCart.module.css';
import Notification from '../Notification/Notification';


export default function Sidecart() {
    
    const [cart, setCart] = useState([]);
    const [edit, setEdit] = useState(false);

    const toggleEdit = () => {
        setEdit(!edit);
    }
    
    function addToCart(item) {
        
        let found = false;
        let newCart = [];

        for (let i = 0; i < cart.length; i++) {
            if (cart[i].id === item.id) {
                let updatedItem = {
                    id: cart[i].id,
                    name: cart[i].name,
                    price: cart[i].price,
                };
                newCart.push(updatedItem);
                found = true;
            }
        } if (!found) {
            newCart.push(cart[i]);
        }
        setCart(newCart);
    }


    function itemQuantity(item) {
        
        let quantity = 0;

        for (let i = 0; i < cart.length; i++){
            if (cart[i].id === item.id) {
                quantity++;
            } else {
                addToCart(item);
            }
        }
    }

    return (

        <div className={styles.sideCart}>
            <button onClick={toggleEdit}>
                Update
            </button><p>{item.name} + ${item.price}</p>
            <button onClick={function () { submit(item); }}> Checkout </button>
            <Link>
                <Checkout />
            </Link>

        </div>

    );
}