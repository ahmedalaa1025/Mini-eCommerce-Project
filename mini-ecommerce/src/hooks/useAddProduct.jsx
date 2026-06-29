import React, { useState } from 'react'
import { useNavigate } from "react-router";
import toast from 'react-hot-toast';

const useAddProduct = () => {

 const [product, setProduct] = useState({
    image : "",
    title : "",
    price : "",
    description : ""
  })

    const [error,setError] = useState('')

    const [loading,setLoading] = useState(false)

    let navigate = useNavigate();

    const notify = () => toast.success('Product added successfully.');

    function onSubmit(e) {
    e.preventDefault()

    if (product.description == '' || product.image == '' || product.price == '' || product.title == '') {
      setError('All fields are required')
      return
    }

    setLoading(true)
    fetch('http://localhost:3001/products',{
      method : 'POST',
      headers : {
        'content-type' : 'application/json'
      },
      body:JSON.stringify(product)
    }).then(res=>res.json()).then(()=>{
       notify()
       setTimeout(() => {
        
        navigate('/admin')
       }, 500);
       
    }).finally(() => {
      setLoading(false)
      setProduct({
        image : "",
        title : "",
        price : "",
        description : ""
      })
    })
  }

    function onChange(e) {
    if (e.target.value.length > 50) {
      return setError(`${e.target.id} must be less than 50 characters ${e.target.value}`)
    } else {
      setError('')
    }
    setProduct({...product,[e.target.id]:e.target.value})
  }

  return {
    product,
    setProduct,
    error,
    loading,
    onSubmit,
    onChange
  }
}

export default useAddProduct