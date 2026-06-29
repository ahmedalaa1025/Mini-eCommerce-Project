import React, { useEffect, useState } from 'react'
import Card from '../components/Card';
import { Link } from 'react-router-dom';
import { api } from '../utils/api';
import toast from 'react-hot-toast';

const Admin = () => {
  const [products,setProducts] = useState([])
  useEffect(() => {
    fetch('http://localhost:3001/products').then(res => res.json()).then(data=>setProducts(data))
  },[])

  const notify = () => toast.success('Product deleted successfully.');

  function deleteProduct(id) {
    api.delete(`/products/${id}`).then((data)=>{
      let newProducts = products.filter(product=>product.id !== id)
      setProducts(newProducts);
      notify()
    })
  }

  return (
    <div>
      <div className = 'flex justify-end'>
        <Link to = {'/admin/add-product'} className = 'bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded cursor-pointer m-4'>Add Product</Link>
      </div>
       <div className = 'grid grid-cols-5 gap-4 p-4'>
      {products.map(product => <Card key = {product.id} deleteProduct = {deleteProduct} product = {product} admin/>)}
       </div>
    </div>
  );
};


export default Admin