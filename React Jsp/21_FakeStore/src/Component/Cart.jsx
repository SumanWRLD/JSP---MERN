import React, { useContext } from 'react'
import ProductContext from './ProductContext'

function Cart() {
  const {cart} = useContext(ProductContext)
  return (
    <>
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
                <ol className="list-group">
                    {
                      cart.map(prod=>{
                        <li>prod.title</li>
                      })
                    }
                </ol>
            </section>
        </>
    )
    </>
  )
}

export default Cart