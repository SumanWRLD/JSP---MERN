import React, { useState } from 'react'

const ControlledForm = () => {
    let [usn,setUsn] = useState('') ;
    let [psw,setPsw] = useState('')
  return (
    <>
        <section className="container-fluid mt-5">
            <div className="row">
                <div className="col-3 m-auto">
                    <div className="card ">
                        <div className="card-header bg-warning">
                            <h1>ControlledForm</h1>
                        </div>
                        <div className="card-body">
                            <input className='form-control mb-3' type="text" value={usn} placeholder='Enter Username' onChange={(e)=>{
                                setUsn(e.target.value)
                            }}/>
                            <input className='form-control' type="password" value={psw} placeholder='Enter Password' onChange={(e)=>{
                                setPsw(e.target.value)
                            }}/>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}

export default ControlledForm