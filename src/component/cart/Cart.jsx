import React from 'react';
import './Cart.css'

const Cart = ({cartBottle}) => {
    return (
        <div className='cart-product'>
            <img src={cartBottle.img} alt="" />
        </div>
    );
};

export default Cart;