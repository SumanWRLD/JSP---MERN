import React, { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import ProductContext from './Component/ProductContext';
import Home from './Component/Home';
import Cart from './Component/Cart';



function App() {

  const [product, setProduct] = useState([]);
  const [loading, setLoader] = useState(true);
  const [error, setError] = useState(true);
  const [cart, setCart] = useState([]);


  useEffect(() => {
    FetchhProd()
  }, [])


  async function FetchhProd() {
    try {
      let res = await fetch('https://fakestoreapi.com'); 
      let data = await res.json();
      setProduct(data);
      setLoader(false);
      setError(false);
    }
    catch (err) {
      setError(err.message);
      setLoader(false);
    }
  }

  function handleCart(id) {
    // check if already exist 
    const Exist = cart.find(c => c.id === id);

    if (Exist) {
      const updatedCart = cart.map(prod =>
        prod.id === id ? { ...prod, quantity: prod.quantiiy + 1 } : prod
      )
      setCart(updatedCart);
    } else {
      const newProd = product.find(p => p.id === id);
      setCart(prev => ([...prev, newProd]))
      console.log(cart);

    }
  }

  return (
    <>
      <ProductContext.Provider value={{ product, setProduct, loading, setLoader, error, setError, handleCart }} >
        <Home />
        {/* <Cart /> */}
      </ProductContext.Provider>
    </>
  )
}

export default App