import React from 'react'

const CardCart = ({item,increament,decreament}) => {
  return (
    <div className = 'bg-gray-300 rounded-lg border pr-4 border-gray-100 shadow-md h-40 mt-8 flex items-center justify-between'>
      <img className = 'w-40 h-full p-4 object-cover rounded-lg' src = {item.image} alt = "product" />
      <h3>{item.title}</h3>
      <h4>{item.price}$</h4>
      <div className = 'flex items-center justify-between gap-4'>
        <button onClick = {() => decreament(item.id)} className = 'w-8 h-8 rounded-lg bg-green-400'>-</button>
        <span>{item.quantity}</span>
        <button onClick = {() => increament(item.id)} className = 'w-8 h-8 rounded-lg bg-green-400'>+</button>
      </div>
      <h4>{item.price * item.quantity}$</h4>
    </div>
  )
}

export default CardCart