import React, { useEffect, useState } from 'react'
import { NavLink } from 'react-router-dom'

function Cart() {
  const [input, setInput] = useState('') ;
  const [debounced,setDebounced] = useState('') ;

  useEffect(()=>{
    let intervalId = setTimeout(()=>{
      setDebounced(input);
    },500)

    return ()=> clearTimeout(intervalId) ;
  })
  return (
    <>
    <h2>Cart page</h2>
    <div className="input-group my-3">
          <input type="text" value={input} onChange={(e)=>setInput(e.target.value)} className='form-control' />
          <button type='submit' className="btn btn-warning ">Search</button>
    </div>
    <h5>input: {input}</h5>
    <h5>Debounced value :{debounced}</h5> 
    </>
  )
}

export default Cart