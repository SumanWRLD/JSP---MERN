import React, { useState } from 'react'

const Child = ({pass,fn}) => {

  let[usn,setUsn] = useState(''); 
  

  return (
    <>
        <h1>Parent Data : {pass}</h1>
        <input className='form-control' type="text" value={usn} onChange={(e)=>{
          setUsn(e.target.value)
          fn(e.target.value) ;
        }} />
    </>
  )
}


export default Child ;