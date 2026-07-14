import React from 'react'
import Profile from './Profile'
import Button from './Button'

const Dashbord = ({ children }) => {
    return (
        <>
            <div className="container">
                <div className="row mt-5">
                    <div className="col-12">

                        <div className="card shadow-sm ">

                            <div className="card-header bg-warning d-flex align-items-center justify-content-between text-center">
                                <h1>User Dashboard</h1>
                            </div>

                            <div className="card-body">
                                {children}
                            </div>

                            <div className="card-footer d-flex justify-content-end gap-2">

                                <Button color = 'success'>Add User</Button>

                                <Button color= 'info'>Remove User</Button>

                                <Button color= 'primary'>Update User details</Button>

                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </>
    )
}

export default Dashbord