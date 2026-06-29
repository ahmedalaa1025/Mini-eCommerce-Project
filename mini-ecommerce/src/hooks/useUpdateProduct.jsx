import { useState } from "react";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import { api } from "../utils/api";


const useUpdateProduct = () => {
  const [product, setProduct] = useState({
      image : "",
      title : "",
      price : "",
      description : ""
    })
  
      const [error,setError] = useState('')
  
      const [loading,setLoading] = useState(false)
  
      let navigate = useNavigate();
  
      const notify = () => toast.success('Product updated successfully.');
  
      function onSubmit(e) {
      e.preventDefault()
  
      if (product.description == '' || product.image == '' || product.price == '' || product.title == '') {
        setError('All fields are required')
        return
      }
  
      setLoading(true)

      api.put(`/products/${product.id}`,product).then(()=>{
        notify()
          setTimeout(() => {
          navigate('/admin')
         }, 500);
      }).finally(() => {
        setLoading(false)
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

export default useUpdateProduct