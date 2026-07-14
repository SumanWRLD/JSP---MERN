import React from 'react'

function Navbar({total}) {
  return (
    <nav className="navbar bg-warning">
      <div className="container-fluid">
        <a href="#" className="navbar-brand">
          Todo list
        </a>
        <button className="btn">Total task {total} </button>
      </div>
    </nav>
  )
}

export default Navbar