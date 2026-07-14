import React, { useContext } from 'react'
import { Link, NavLink } from 'react-router-dom'

function Navbar() {
  return (
    <>
      <nav className="navbar bg-warning sticky-top z-1" >
        <div className="container-fluid">
          <a href="#" className="navbar-brand">MovieHub</a>
          <div className="links">
            <Link to={'/'} className='btn me-2'>Home</Link>
            <Link to={'/watched'} className='btn me-2'>watched</Link>
            <Link to={'/watchlater'} className='btn me-2'>watch later</Link>
          </div>
        </div>
      </nav>
    </>

  )
}

export default Navbar