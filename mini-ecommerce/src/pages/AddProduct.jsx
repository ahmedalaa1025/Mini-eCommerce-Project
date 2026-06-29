import React, { useState } from 'react'
import useAddProduct from '../hooks/useAddProduct'

const AddProduct = () => {

  const {error , product , loading , onSubmit , onChange} = useAddProduct() 


  return (
     <div>
      <form onSubmit = {onSubmit} className = 'flex flex-col items-center gap-4 w-1/3 mx-auto rounded-lg border-gray-100 shadow-md bg-gray-300 p-4 mt-8'>
         <label htmlFor = "image" className = "label">Image URL</label>
         <input value = {product.image} className = "input" onChange = {onChange} type = "url" placeholder = "Image URL" id = "image"/>

         <label htmlFor = "title" className = "label">Title</label>
         <input value = {product.title} className = "input" onChange = {onChange} type = "text" placeholder = "title" id = "title"/>

         <label htmlFor = "price" className = "label">Price</label>
         <input value = {product.price} className = "input" onChange = {onChange} type = "number" placeholder = "price" id = "price"/>

         <label htmlFor = "description" className = "label">Description</label>
         <textarea value = {product.description} className = "input" onChange = {onChange} type = "text" placeholder = "description" id = "description"/>

         {error && <p className = "text-red-500 text-center">{error}</p>}

         <button disabled = {loading} className = "px-3 py-3 w-full mx-2 bg-green-800 text-white rounded-lg cursor-pointer">{loading ? 'loading...' : 'Add product'}</button>
      </form>
     </div>
  )
}

export default AddProduct
