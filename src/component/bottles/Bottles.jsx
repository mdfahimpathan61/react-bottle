import React, { use, useState } from 'react';
import Bottle from '../bottle/Bottle';
import './Bottles.css'

const Bottles = ({ bottlesPromise }) => {
    const bottlesData = use(bottlesPromise);
    //console.log(bottlesData)

    const [boughtBottles, setBoughtBottle] = useState([])

    const handleBoughtBottles = (name, isBought) => {
        !isBought && setBoughtBottle([...boughtBottles, name])
        !isBought || setBoughtBottle(boughtBottles.filter(bottleName => bottleName !== name))
    }
    return (
        <div>
            <h1>Total bottle : {bottlesData.length}</h1>
            <hr />
            <h4>I bought {boughtBottles.length} bottles</h4>
            <h5>My bottles list : </h5>

            <ol>
                {
                    boughtBottles.map(boughtBottle => <li>{boughtBottle}</li>)
                }
            </ol>

            <hr /><hr />

            <div className='bottles-container'>
                {
                    bottlesData.map(bottle => <Bottle key={bottle.id} bottle={bottle} handleBoughtBottles={handleBoughtBottles}></Bottle>)
                }
            </div>

        </div>
    );
};

export default Bottles;