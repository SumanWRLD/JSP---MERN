import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../index.css'




const Card = () => {
  return (
    <>
        <div className="col-6 col-md-3 mb-3">
            <div className="card text-center shadow">
                <div className="card-header text-white">
                    <img src="https://images.unsplash.com/photo-1654110455429-cf322b40a906?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" alt="" height={100} width={100} style={{borderRadius : 50}} />
                </div>
                <div className="card-body">
                    <h3>Name : Suman Patra</h3>
                    <h5>Job role : SDE </h5>
                    <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Provident, necessitatibus.</p>
                </div>
                <div className="card-footer">
                    <button className='btn btn-warning'>View Profile</button>
                </div>
            </div>
        </div>
    </>
  )
}

export default Card