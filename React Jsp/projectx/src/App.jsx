import React, { lazy, Suspense } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Component/Navbar'
import Cart from './Component/Cart';
import ProductDetails from './Component/ProductDetails';
import Reviews from './Component/Reviews';
import ReviewDetails from './Component/ReviewDetails';

const Home = lazy(() => import('./Component/Home'));
const Product = lazy(() => import('./Component/Product'));




function App() {
  return (
    <>
      <BrowserRouter>
        <Navbar />
        <Suspense fallback={<h2>Loading...</h2>}>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/product' element={<Product />}>
            </Route>
            <Route path='/product/:prodid' element={<ProductDetails />}> </Route>
            <Route path='/product/:prodid/review' element={<Reviews />}> </Route>
            <Route path='/product/:prodid/review/:reviewId' element={<ReviewDetails />} />
            <Route path='/cart' element={<Cart />} />

          </Routes>
        </Suspense>
      </BrowserRouter>

    </>
  )
}

export default App
