import React from 'react'

function Navbar({login,toggleLogin,total}) {
  return (
    <nav className="navbar bg-warning">
      <div className="container-fluid">
        <a href="#" className="navbar-brand">
          Todo list
        </a>
        <button className="btn" onClick={toggleLogin}>{`${login?'LogOut':'LogIn'}`}</button>
        <button className="btn">{}</button>
      </div>
    </nav>
  )
}

export default Navbar