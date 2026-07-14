import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import Navbar from './Component/Navbar'
import ControlledForm from './Component/ControlledForm'
import UncontrolledForm from './Component/UncontrolledForm'

function App(){
  return(
      <>
      <Navbar />
      {/* <ControlledForm /> */}
      <UncontrolledForm />
      </>
  )
}

export default App