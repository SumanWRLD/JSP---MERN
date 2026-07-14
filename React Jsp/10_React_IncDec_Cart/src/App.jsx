import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'

const App = () => {
  let productList = [{ name: "shirt", id: 101, price: 1999, rating: 4.6, qty: 1 },
  { name: "Shoes", id: 102, price: 1999, rating: 4.6, qty: 1 },
  { name: "Jeans", id: 103, price: 2999, rating: 4.6, qty: 1 },
  { name: "T Shirts", id: 104, price: 999, rating: 4.6, qty: 1 },
  { name: "Cargos", id: 105, price: 1699, rating: 4.6, qty: 1 }
  ]

  function handleInc(id) {
    setProducts((prev) => (prev.map((prod) =>
      prod.id == id ? { ...prod, qty: prod.qty + 1 } : prod
    )))
  }

  function handleDec(id) {
    setProducts((prev) => (prev.map((prod) => {
      return ((prod.id == id && prod.qty > 1) ? { ...prod, qty: prod.qty - 1 } : prod)
    })))
  }
  let [products, setProducts] = useState(productList)
  return (
    <>

      <section className="container mt-4">
        <div className="row">
          <div className="col-6 m-auto">
              <table className="table table-bordered table-hover">
              <thead>
                <th>Prod Name</th>
                <th>Price</th>
                <th>Rating</th>
                <th>Total Price</th>
                <th>Qty</th>
              </thead>
              <tbody>
                {products.map((prod) => {
                  return (
                    <tr key={prod.id}>
                      <td>{prod.name}</td>
                      <td>MRP ₹{prod.price}</td>
                      <td>⭐{prod.rating}</td>
                      <td>{prod.price * prod.qty}</td>
                      <td>
                        <div className="btn-group">
                          <button className="btn btn-sm btn-danger" onClick={() => handleDec(prod.id)}>
                            -
                          </button>

                          <button className="btn btn-sm btn-light" disabled>
                            {prod.qty}
                          </button>

                          <button className="btn btn-sm btn-success" onClick={() => handleInc(prod.id)}>
                            +
                          </button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}

export default App