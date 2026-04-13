import React, { useState } from 'react';
import './Bottle.css'
import Bottles from '../bottles/Bottles';

const Bottle = ({bottle, handleBoughtBottles}) => {
    const {img,name,price,stock} = bottle;
    const [button, setButton] = useState(false)
    const [quantity, setQuantity] = useState(stock);

    const buyButton =(set) =>{
        setButton(set)
        console.log(set)
    }

    const updateQuantity = () =>{
        !button && setQuantity(quantity-1)
        !button || setQuantity(quantity + 1)
    }
    return (
        <div className='bottle'>
            <img src={img} alt="" />
            <h4>{name}</h4>
            <p>Price : {price}</p>
            <p>{quantity} piece remain</p>
            <button className={button ? "buyButton":"notBuyButton"} onClick={() => {buyButton(!button) , updateQuantity(), handleBoughtBottles(name,button) }  }>{button ?"Carcle order" :"Buy now"}</button>
            
        </div>
    );
};

export default Bottle;