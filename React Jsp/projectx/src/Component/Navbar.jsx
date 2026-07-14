import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <nav className='navbar bg-warning sticky-top'>
        <div className="container-fluid">
            <a className='navbar-brand' href="#">Navbar</a>
            <div className="container-fluild">
            <NavLink className='btn' to={'/'}>Home</NavLink>
            <NavLink className='btn' to={'/product'}>Product</NavLink>
            <NavLink className='btn' to={'/cart'}>Cart</NavLink>
        </div>
        </div>
        
    </nav>
  )
}

export default Navbar