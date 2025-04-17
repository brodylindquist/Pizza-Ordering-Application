import { useState, useEffect } from 'react'
import CheckoutView from 'CheckoutView/CheckoutView.css'
import MenuView from 'MenuView/MenuView'

export default function CheckoutView() {
    const [cart, setCart] = useState([])
    const [menu, setMenu] = useState([])
    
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

    function getTotal() {
        let total = 0;

        for (let i = 0; i < cart.length; i++) {
            total += cart[i].price * cart[i].quantity; 
        }
        return total;
    }

    function placeOrder() {
        alert("Thank you for your order!");
        setCart([]);
    }

    return (
        <div>
            <h2>
                Checkout
            </h2>
            {cart.map(function (item) {
                return (
                    <div key={item.id}>
                        <p>{item.name} + ${item.price}</p>
                        <button onClick={function () { submit(item); }}> Place Order </button>
                    </div>
                );
            })}
        </div>
    )

    

}
