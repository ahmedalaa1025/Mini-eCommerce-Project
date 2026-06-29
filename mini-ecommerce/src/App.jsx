import { Route, Routes } from 'react-router-dom';
import Home from './pages/Home';
import Header from './components/Header';
import ProductDetails from './pages/ProductDetails';
import Admin from './pages/Admin';
import AddProduct from './pages/AddProduct';
import { Toaster } from 'react-hot-toast';
import UpdateProduct from './pages/UpdateProduct';
import Cart from './pages/Cart';
import { createContext, useState } from 'react';
import Provider from './components/Provider';


function App() {



  return (
    <>

     <Provider>
    <Header />

      <Routes>

        <Route path = '/' element = {<Home/>}/>
        <Route path = '/product-details/:id' element = {<ProductDetails />}/>
        <Route path = '/admin' element = {<Admin />}/>
        <Route path = '/cart' element = {<Cart />}/>
        <Route path = '/admin/add-product' element = {<AddProduct />}/>
        <Route path = '/admin/update-product/:id' element = {<UpdateProduct />}/>
      </Routes>
      <Toaster/>
     </Provider>
    
  
   </>
  );
}

export default App
