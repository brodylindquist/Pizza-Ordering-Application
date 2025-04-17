import { useState } from 'react';
import CheckoutView from '../CheckoutView/CheckoutView';

export default function OrderStatusView() {

    const [orderId, setOrderId] = useState('');
    const [status, setStatus] = useState('');


    function checkOrderStatus() {
        

        if (newOrder) {
            setStatus('Pending');
        } else {
            if (!newOrder) {
                setStatus('');
            }
        }
    }

//any new order will automatically be pending. 
}