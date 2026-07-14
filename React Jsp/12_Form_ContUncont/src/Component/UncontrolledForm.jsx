import React from 'react'
import { useRef } from 'react';

const UncontrolledForm = () => {
    let usnRef = useRef();
    let pwRef = useRef();

    function handleInput() {
        console.log(usnRef.current.value);
        console.log(pwRef.current.value);
    }
    
    return (
        <section className="container-fluid mt-5">
            <div className="row">
                <div className="col-3 m-auto">
                    <div className="card shadow">
                        <div className="card-body">
                            <input className='form-control mb-2' type="text" ref={usnRef} placeholder='Enter username' />
                            <input className='form-control mb-2' type="password" ref={pwRef} placeholder='Enter password' />
                            <button className='form-control btn btn-warning' onClick={handleInput}>Submit</button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default UncontrolledForm