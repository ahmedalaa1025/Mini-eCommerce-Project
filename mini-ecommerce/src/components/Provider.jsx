import React, { createContext, useEffect, useState } from 'react'

export const CartContext = createContext()

const Provider = ({children}) => {

const [cartItems, setCartItems] = useState([
])

useEffect(() => {
  setCartItems(cartItems.map(item => ({...item, quantity: 1})))
},[cartItems.length])

useEffect(() => {
  localStorage.setItem('cartItems', JSON.stringify(cartItems))
}, [cartItems])

function increament (id){
  setCartItems(cartItems.map(item => {
    if (item.id == id){
      return {...item, quantity: item.quantity + 1}
    }
    return item
  }))
}

function decreament (id){
  setCartItems(cartItems.map(item => {
    if (item.id == id && item.quantity > 1){
      return {...item, quantity: item.quantity - 1}
    }
    return item
  }))
}

function clearAll (){
  setCartItems([])
}

function addToCart (product){
  let isExist = cartItems.find(item => item.id == product.id)
  if (isExist){
    return setCartItems(cartItems.map(item => {
      if (item.id == product.id){
        return {...item, quantity: item.quantity + 1}
      }
      return item
    }))
  }
  setCartItems([...cartItems, product])
}

  return (
    <CartContext.Provider value = {{cartItems, increament, decreament, addToCart, clearAll}}>

    {children}
    </CartContext.Provider>
    
  )
}

export default Provider