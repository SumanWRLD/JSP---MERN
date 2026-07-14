import React, { useContext } from 'react'
import themecontext from './ThemeContext'

function Navbar() {
  let {isLogin,handleLogin} = useContext(themecontext)
  return (
    <>
      <nav className="navbar bg-warning" >
      <div className="container-fluid">
        <a href="#" className="navbar-brand">Context API</a>
        <button className="btn" onClick={handleLogin}>{isLogin?'log out':'log in'}</button>
      </div>
    </nav>
    </>
    
  )
}

export default Navbar