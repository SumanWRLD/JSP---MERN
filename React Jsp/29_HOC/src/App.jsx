import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import WithMessage from './Component/WithMessage'
import Greet from './Component/Greet'




function App(){
  const WithGreet = WithMessage(Greet)
  return(
    <>
      <WithGreet name= 'alex' isLogin={false}/>
    </>
  )
}

export default App
