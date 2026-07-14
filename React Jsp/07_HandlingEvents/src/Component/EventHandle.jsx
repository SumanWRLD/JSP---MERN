import React, { useState } from 'react'

const EventHandle = () => {

    let [count, setCount] = useState(0);
    let [name, setName] = useState('Max')

    function handleInc() {
        setCount(count + 1);
    }

    function handleDec() {
        if (count > 0) {
            setCount(count - 1)
        }
    }

    function handleRes() {
        setCount(0)
    }

    function handleIncFive() {
        setCount(count + 5)
    }

    return (
        <>
            <div className="row">
                <div className="col-5 m-auto ">
                    <div className="card">
                        <div className="card-header">
                            <h1>count:{count}</h1>
                        </div>
                        <div className="card-body">
                            <button className='btn btn-dark mx-2' onClick={handleInc}>Increament</button>
                            <button className='btn btn-dark mx-2' onClick={handleDec}>Decreament</button>
                            <button className='btn btn-dark mx-2' onClick={handleRes}>Reset</button>
                            <button className='btn btn-dark mx-2' onClick={handleIncFive}>Increament 5</button>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}

export default EventHandle