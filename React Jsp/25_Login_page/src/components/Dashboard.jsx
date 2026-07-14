import React from 'react'
import { Link } from 'react-router-dom'

function Dashboard() {
  return (
    <>
        <section className="container-fluid mt-5">
            <div className="row">
                <div className="col-4 m-auto">
                    <div className="card">
                        <div className="card-body">
                            <h1>Welcome, Admin</h1>
                        </div>
                        <div className="card-footer">
                            <Link className='btn' to={'/'}>Back</Link>
                            <Link className='btn' to={'/home'}>Home</Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}

export default Dashboard