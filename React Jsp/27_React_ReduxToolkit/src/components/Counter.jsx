import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { decrement, increment, reset } from '../features/CountSlice';

function Counter() {
    let state = useSelector((state)=>state.counter) ;
    let dispatch = useDispatch()

    return (
        <>
            <section className="container-fluid mt-5">
                <div className="row">
                    <div className="col-4 m-auto">
                        <div className="card">
                            <div className="card-header bg-warning">
                                <h3 className='text-center'>counter</h3>
                            </div>
                            <div className="card-body text-center">
                                <h3>count: {state.count}</h3>
                            </div>
                            <div className="btn-group text-center">
                                <button className="btn btn-success" onClick={()=>dispatch(decrement())}>-</button>
                                <button className="btn btn-danger" onClick={()=>dispatch(reset())}>Res</button>
                                <button className="btn btn-success" onClick={()=>dispatch(increment())}>+</button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </>
    )
}

export default Counter