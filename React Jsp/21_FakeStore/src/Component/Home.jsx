import React, { useContext } from 'react'
import ProductContext from './ProductContext'

function Home() {
    const {product,loading,handleCart} = useContext(ProductContext)
  return (
        <>
            {
                loading && <div className='min-vh-100 d-flex justify-content-center align-items-center'>
                    <div className="spinner-border " role="status">
                        <span className="sr-only"></span>
                    </div>
                    <span>Loading</span>
                </div>
            }
            <section className="container">
                <div className="row">
                    {
                        product.map(prod => {
                            return <div className="col-3 mb-3">
                                <div className="card h-100 ">
                                    <div className="card-header text-center">
                                        <img src={prod.image} className='card-image' alt="" style={{ height: '200px', width: '200px', objectFit: 'cover' }} />
                                    </div>
                                    <div className="card-body">
                                        <h3>{prod.title}</h3>
                                        <h5>Price: {prod.price}₹</h5>
                                        <h6>rating: {prod.rating.rate}⭐</h6>
                                    </div>
                                    <div className="card-footer">
                                        <button className="btn btn-success float-end" onClick={()=>{handleCart(prod.id)}} >Add to card</button>
                                    </div>
                                </div>
                            </div>
                        })
                    }
                </div>
            </section>
        </>
    )
}

export default Home