import React, { useEffect, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

function Product() {

  const [products, setProducts] = useState([]);
  const [searchParams,setSearchParams] = useSearchParams('') ;
  const search = searchParams.get('product') || ''

  useEffect(() => {
    fetch('https://fakestoreapi.com/products')
      .then(res => res.json())
      .then(data => setProducts(data))
  }, [])

  return (
    <>
      <section className="container-fluid">
        <div className="input-group my-3">
          <input type="text" value={search} onChange={(e)=>setSearchParams({product:e.target.value})} className='form-control' />
          <button type='submit' className="btn btn-warning ">Search</button> 
        </div>
        <div className="row g-2">
          {
            products.map((item) => (
              <div className="col-3 mb-3" key={item.id}>
                <div className="card h-100 p-3">

                  <img src={item.image} height="150"style={{ objectFit: 'contain' }}/>
                  <h6 className="mt-2">
                    {item.title}
                  </h6>
                  <p>⭐ {item.rating.rate}/5</p>
                  <h6>${item.price}</h6>
                  <div className="mt-auto">
                    <Link to={`${item.id}`} className="btn btn-primary w-100">
                      View Details
                    </Link>
                  </div>

                </div>
              </div>
            ))
          }
        </div>
      </section>
      
    </>
  )
}

export default Product