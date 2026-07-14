import React from 'react'
import { Link } from 'react-router-dom'


function Home() {
  return (
    <>
    <section className="container-fluid mt-5">
                <div className="row">
                    <div className="col-4 m-auto">
                        <div className="card">
                            <div className="card-body">
                                <h1>Welcome to home page</h1>
                            </div>
                            <div className="card-footer">
                                <Link className='btn' to={'/dashboard'}>Dashboard</Link>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
    </>
  )
}

export default Home