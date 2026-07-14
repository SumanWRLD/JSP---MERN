import React from 'react'
import Button from './Button'

const Card = ({ user }) => {
    return (
        <div className="col-md-3">

            <div className="card h-100 shadow-sm border-warning">
                <div className="card-body text-center">
                    <div className="mx-auto d-flex justify-content-center align-items-center mb-3" style={{ height: "200px", width: "200px", borderRadius: "50%", border:"1px solid orange", backgroundColor:"orange" }}>
                        <img
                        src={user.img}
                        className="card-img-top"
                        style={{ height: "195px", width: "195px", objectFit: "cover", borderRadius: "50%", border:"2px solid white" }}
                    />
                    </div>
                    <h3>{user.name}</h3>
                    <h6>Age: {user.age}</h6>
                    <p className="text-secondary">{user.job_profile}</p>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Mollitia, vitae!</p>
                    <Button >View details</Button>
                </div>
            </div>

        </div>
    )
}

export default Card