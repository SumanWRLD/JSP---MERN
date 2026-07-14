import React from 'react'

function Button({children,handleCount}) {
    console.log('button',children);
    
  return (
    <>
    <button onClick={()=>{handleCount()}}>{children}</button>
    </>
  )
}

export default React.memo(Button)