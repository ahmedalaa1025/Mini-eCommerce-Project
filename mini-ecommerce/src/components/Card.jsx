import { Link } from 'react-router-dom';

const Card = ({product , deleteProduct , admin = false, addToCart}) => {
  return <div className = 'card'>
    <div className = 'h-2/3'>
      <img src = {product.image} alt = 'product' className = 'w-full h-5/6 object-cover rounded-lg mx-auto'/>
      <h3 className = 'mt-3 pl-3 font-semibold text-xl'>{product.title}</h3>  
    </div>
    <div className = 'pb-2 flex justify-center'>
      <Link className = 'w-full mx-2' to = {admin ? `/admin/update-product/${product.id}`:`/product-details/${product.id}`}>
      <button className = {`px-3 py-2 w-full ${admin ? 'bg-yellow-400 text-black':'bg-blue-400'} rounded-lg cursor-pointer`}>{admin ? "Update" : "Details"}</button>    
      </Link>
      <button onClick = {admin ?()=>deleteProduct(product.id):()=>addToCart(product)} className = {`px-3 py-2 w-full mx-2 ${admin ? 'bg-red-500' : 'bg-black text-white'}  rounded-lg cursor-pointer`}>{admin ? "Delete" : "Add to cart"}</button>
    </div>
  </div>
};

export default Card
