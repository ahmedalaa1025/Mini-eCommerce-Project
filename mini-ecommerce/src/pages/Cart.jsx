import React, { useContext, useEffect} from 'react'
import CardCart from '../components/CardCart'
import { CartContext } from '../components/Provider'

const Cart = () => {

const {cartItems, increament, decreament, clearAll} = useContext(CartContext)

if (cartItems.length == 0){
  return <h2 className = 'text-center text-3xl font-bold mt-8'>Your cart is empty</h2>
}

  return (
    <div className = 'px-4 mx-auto grid grid-cols-6 gap-3'>

          <div className = 'col-span-4'>
               {
                cartItems.map(item => (
                 <CardCart key = {item.id} item = {item}  increament={increament} decreament={decreament}/>
                ))
              }
          </div>

      <div className = 'col-span-2 bg-gray-600 rounded-lg p-4 mt-8'>
        <h3 className = 'text-2xl font-bold text-white'>Total: {cartItems.map(item => item.price * item.quantity).reduce((a , b) => a + b, 0)}$</h3>
        <button className = 'w-full mt-4 py-2 bg-green-400 rounded-lg text-white font-bold'>Checkout</button>
        <button onClick = {clearAll} className = 'w-full mt-4 py-2 bg-red-400 rounded-lg text-white font-bold'>ClearAll</button>
      </div>
    </div>
  )
}

export default Cart