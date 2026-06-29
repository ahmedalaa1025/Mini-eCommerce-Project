import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom'

const ProductDetailsComponent = () => {
   const [product,setProduct] = useState(null)
   const { id } = useParams()
    useEffect(() => {
      fetch(`http://localhost:3001/products/${id}`).then(res => res.json()).then(data=>setProduct(data))
    },[])
  return (
    <div className = 'bg-sky-100 rounded-lg border border-gray-100 shadow-md h-80 w-10/12 mt-8 flex items-center'>
       <img src = {product?.image} alt = "product" className = 'w-1/3 h-11/12 p-4 object-cover rounded-lg'/>

       <div className = 'flex flex-col gap-4'>
          <h3 className = 'font-semibold text-xl'>{product?.title}</h3>
          <p className = 'text-gray-600'>{product?.description}</p>
          <h2 className = 'font-semibold text-xl'>Price : {product?.price}</h2>
          <div className = 'flex justify-between items-center border-gray-600 rounded-lg w-1/3 mx-auto'>
            <button className = 'w-12 h-12 bg-white border border-gray-600 rounded-lg cursor-pointer'>-</button>
            <span>1</span>
            <button className = 'w-12 h-12 bg-white border border-gray-600 rounded-lg cursor-pointer'>+</button>
          </div>
          <div className = 'pb-2 flex justify-center'>
            <button className = 'px-3 py-2 w-full mx-2 bg-blue-400 rounded-lg cursor-pointer'>Pay now</button>
            <button className = 'px-3 py-2 w-full mx-2 bg-black text-white rounded-lg cursor-pointer'>Pay now</button>
          </div>
       </div>
    </div>
  )
}

export default ProductDetailsComponent