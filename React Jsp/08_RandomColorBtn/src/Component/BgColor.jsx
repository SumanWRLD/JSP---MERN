import React, { useState } from 'react'

const BgColor = () => {

    function randomHex(){
        let hex = '0123456789abcdef' ;
        let color = '#' ;
        for(let i = 0 ; i<6 ;i++){
            color+= hex[Math.floor(Math.random()*16)]
        }
    }

    let [color,setColor] = useState(`rgb(${Math.trunc(Math.random()*255)},${Math.trunc(Math.random()*255)},${Math.trunc(Math.random()*255)})`) ;
  return (
    <>
        <div style={{padding:'50px',backgroundColor:color}}>
            {/* <button className='btn' onClick={()=>setColor(`rgb(${Math.trunc(Math.random()*255)},${Math.trunc(Math.random()*255)},${Math.trunc(Math.random()*255)})`)} >Change</button> */}
            <button onClick={()=>setColor(randomHex())}></button>
        </div>
    </>
  )
}

export default BgColor