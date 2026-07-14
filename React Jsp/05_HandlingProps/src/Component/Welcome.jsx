import React from 'react'

const Welcome = ({sdetails,eligible}) => {
    let {name,age} = sdetails ;
    console.log(eligible);
    
  return (
    <>
        <h1>name : {name}</h1>
        <h4>age : {age}</h4>
        <p>is eligible : {eligible}</p>
    </>
  )
}

export default Welcome