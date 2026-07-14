import React, { useEffect, useState } from 'react'
import { Outlet, Link } from 'react-router-dom'
import Axios from 'axios'

function Reviews() {
  
  return (
    <>
      <h4>Reviews for product </h4>

      <Link to={'1'}>review 1</Link>
      <Link to={'2'}>review 2</Link>
      <Link to={'3'}>review 3</Link>



      <Outlet></Outlet>
    </>
  )
}

export default Reviews