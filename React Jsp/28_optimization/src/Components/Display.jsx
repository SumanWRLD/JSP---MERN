import React from 'react'

function Display({value,title}) {
    console.log('display',title);
    
  return (
    <>
    <h3>{title}:{value}</h3>
    </>
  )
}

export default React.memo(Display)