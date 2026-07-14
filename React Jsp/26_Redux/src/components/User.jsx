import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

function User() {

    let{name,age}=useSelector(state=>state.user) ;

    let dispatch = useDispatch()
    return (
        <>

            <section className="container-fluid mt-5">
                <div className="row">
                    <div className="col-4 m-auto">
                        <div className="card">
                            <card className="card-header bg-warning">
                                <h3 className='text-center'>User</h3>
                            </card>
                            <div className="card-body text-center">
                                <h3>name: {name}</h3>
                                <h3>age: {age}</h3>
                                <button className=" btn btn-danger" onClick={() => dispatch({ type: 'CHANGE' })}>
                                    Change
                                </button>

                            </div>
                        </div>
                    </div>
                </div>
            </section>

        </>
    )
}

export default User