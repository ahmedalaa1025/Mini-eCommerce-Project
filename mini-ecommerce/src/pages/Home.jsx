import { useContext, useEffect, useState } from 'react';
import Card from '../components/Card';
import { CartContext } from '../components/Provider';

const Home = () => {
  const [products,setProducts] = useState([])
  const [loading,setLoading] = useState(false)
  const [error,setError] = useState('')
  const {addToCart} = useContext(CartContext)

  useEffect(() => {
  setLoading(true)

    fetch('http://localhost:3001/products').then(res => res.json()).then(data=>setProducts(data)).catch(err=>setError(err.message)).finally(()=>{
      setLoading(false)
    })
  },[])

  return (
    <div className = 'grid grid-cols-5 gap-4 p-4'>
      {loading && <p className = 'text-center col-span-5'>Loading...</p>}
      {error && <p className = 'text-center col-span-5 text-red-500'>{error}</p>}
      {products?.map(product => <Card addToCart = {addToCart} key = {product.id} product = {product}/>)}
    </div>
  );
};

export default Home
