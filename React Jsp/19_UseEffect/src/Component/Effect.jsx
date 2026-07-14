import React, { useEffect, useState } from 'react'

function Effect() {
    const[name,setName] = useState('Travis') ;
    const[count,setCount] = useState(0) ;

    useEffect(()=>{
        console.log('effect without depen array');
    })

    useEffect(()=>{
        console.log('effect with empty depen array');
        
    },[])

    useEffect(()=>{
        console.log('effect with empty depen array');
        
    },[count]) ;

   return (
    <>
    <h1>name: {name}</h1>
    <button onClick={()=>
        setName('Head')
    }>Change name</button>
    <button onChange={()=>{
        setCount(count+1) ;
    }}>count:{count}</button>
    </>
  )
}

export default Effect