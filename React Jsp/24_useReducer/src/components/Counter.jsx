import React, { useReducer } from 'react'
import countReducer from './countReducer';

function Counter() {
    let initVal = {count:0} ;
    const[counter,dispatch] = useReducer(countReducer,initVal) ;

  return (
    <>
    <h1>count: {counter}</h1>
    <button className='btn' onClick={()=>{dispatch({type:'Inc'})}}>Inc</button>
    <button className='btn' onClick={()=>{dispatch({type:'Dec'})}}>Dec</button>
    <button className='btn' onClick={()=>{dispatch({type:'Res'})}}>Res</button>
    <button className='btn' onClick={()=>{dispatch({type:'IncBy',paylaoad:5})}}>IncBy</button>
    
    </>
  )
}

export default Counter