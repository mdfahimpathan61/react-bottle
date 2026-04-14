
const getDataFromLocalStorage = () =>{
    const getStringdata = localStorage.getItem('cart')

    if(getStringdata){
        const storedCartData = JSON.parse(getStringdata)
        return storedCartData;
    }
    return []
}

const setCartInLocalStorage = (id) =>{
    const cart = getDataFromLocalStorage()
    cart.push(id)

    const stringCart = JSON.stringify(cart);
    localStorage.setItem('cart',stringCart)
}

export {getDataFromLocalStorage as getStorage, setCartInLocalStorage as setStorage}