import React from 'react'
import { useDispatch, useSelector } from 'react-redux'

function Counter() {
    let {count} = useSelector((state)=>state.counter);
    
    let dispatch= useDispatch()
  return (
    <>
        <section className="container-fluid mt-5">
            <div className="row">
            <div className="col-4 m-auto">
                <div className="card">
                    <card className="card-header bg-warning">
                        <h3 className='text-center'>counter</h3>
                    </card>
                    <div className="card-body text-center">
                        <h3>count: {count}</h3>
                        <div className="btn-group">
                            <button className="btn btn-danger" onClick={()=>dispatch({type:'DEC'})}>
                            ➖
                        </button>
                        <button className="btn btn-success" onClick={()=>dispatch({type:'INC'})}>
                            ➕
                        </button>
                        <button className=" btn btn-danger" onClick={()=>dispatch({type:'RES'})}>
                            Reset
                        </button>
                        <button className="btn btn-success" onClick={()=>dispatch({type:'INCBY',payload:5})}>➕5</button>
                        <button className="btn btn-danger" onClick={()=>dispatch({type:'DECBY',payload:5})}>➖5</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        </section>
    </>
  )
}

export default Counter