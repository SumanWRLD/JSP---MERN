import React, { useState } from 'react'

const ControlledForm = () => {
    let [input,setInput] = useState({
        usn:'',
        pwd:'',
        email:'',
        city:''
    })

    function handleInput(e){
        let {name,value} = e.target ;
        setInput(prev=>({...prev,[name]:value}))
    }
  return (
    <> 
        <section className="container-fluid">
            <div className="row">
                <div className="col-3 m-auto">
                    <div className="card shadow">
                        <div className="card-body">
                            <div className="card-header">
                                <h1>Form</h1>
                                <p>{JSON.stringify(input)}</p>
                            </div>
                            
                                <input className='form-control mb-2' type="text" name="usn" value={input.usn} onChange={handleInput} placeholder='Enter username'/>
                                <input className='form-control mb-2'  type="text" name="pwd" value={input.pwd} onChange={handleInput} placeholder='Enter password'/>
                                <input className='form-control mb-2' type="text" name="email" value={input.email} onChange={handleInput} placeholder='Enter e-mail'/>
                                <select className='form-control' name="city" id="" onChange={handleInput} >
                                    <option >Select city</option>
                                    <option value="Bangalore" name='city'>Bangalore</option>
                                    <option value="Hyd" name='city' >Hyd</option>
                                    <option value="Mum" name='city' >Mum</option>
                                </select>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}

export default ControlledForm