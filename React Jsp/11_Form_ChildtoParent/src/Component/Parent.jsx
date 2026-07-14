import React, { useState } from 'react'
import Child from './Child'

const Parent = () => {
    let[pass,setPass] = useState('');
    let[usn,setUsn] = useState('');
    function getData(data){
    setUsn(data)
  }

  return (
    <>
        <div className="row mt-5">
            <div className="col-4 m-auto">
                <div className="card">
                    <div className="card-header bg-warning">
                        <h1>Child data:{usn}</h1>
                        <input className='form-control' type="text" value={pass} onChange={(e)=>{
                            setPass(e.target.value)
                        }} />
                    </div>
                    <div className="card-body">
                        <Child pass={pass} fn={getData}/>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}

export default Parent