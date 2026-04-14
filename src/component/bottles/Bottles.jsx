import React, { use, useEffect, useState } from 'react';
import Bottle from '../bottle/Bottle';
import './Bottles.css'
import { getStorage, setStorage } from '../../utilities/localstorage';
import Cart from '../cart/Cart';

const Bottles = ({ bottlesPromise }) => {
    const bottlesData = use(bottlesPromise);
    //console.log(bottlesData)

    const [boughtBottles, setBoughtBottle] = useState([])

    const handleBoughtBottles = (name, isBought) => {
        !isBought && setBoughtBottle([...boughtBottles, name])
        !isBought || setBoughtBottle(boughtBottles.filter(bottleName => bottleName !== name))
    }

    const [cart, setCart] = useState([])
    const handleSetCart = (bottle) =>{
        setStorage(bottle.id)
        //console.log(getStorage())
        setCart([...cart,bottle])

        //const storedCart =[];
        

        
    }
useEffect(() => {
    const stordIDs = getStorage()
    const stordCart = []
    for(let id of stordIDs){
            //console.log(singleBottle)
            const storedBottle = bottlesData.find(singleBottle => singleBottle.id === id)
            console.log(storedBottle)
            if(storedBottle){
                //storedCart.push(storedBottle)
                //console.log(storedBottle)
                stordCart.push(storedBottle)
            }
        }
        setCart(...cart,stordCart)

},[bottlesData])
console.log(cart)

    

    return (
        <div>
            <h1>Total bottle : {bottlesData.length}</h1>
            <hr />
            {/* <h4>I bought {boughtBottles.length} bottles</h4>
            <h5>My bottles list : </h5>

            <ol>
                {
                    boughtBottles.map(boughtBottle => <li>{boughtBottle}</li>)
                }
            </ol> */}

            <h4>{cart.length} Product in  my cart.</h4>
            <div className='cart-container'>
                {
                    cart.map(cartBottle => <Cart key={cartBottle.id} cartBottle={cartBottle}></Cart>)
                }
            </div>

            

            <hr /><hr />

            <div className='bottles-container'>
                {
                    bottlesData.map(bottle => <Bottle key={bottle.id} bottle={bottle} handleBoughtBottles={handleBoughtBottles} handleSetCart = {handleSetCart}></Bottle>)
                }
            </div>

        </div>
    );
};

export default Bottles;