import React, { useContext } from 'react'
import themecontext from './ThemeContext'
import { Link } from 'react-router-dom'

function Navbar() {
  let {isLogin,handleLogin} = useContext(themecontext)
  return (
    <>
      <nav className="navbar bg-warning" >
      <div className="container-fluid">
        <a href="#" className="navbar-brand">React Router</a>
        <div className="buttons">
                <Link to={'/'} className='btn me-2'>Home</Link>
                <Link to={'/about'} className='btn me-2'>About</Link>
                <button className="btn me-2" onClick={handleLogin}>{isLogin?'log out':'log in'}</button>
        </div>
      </div>
    </nav>
    </>
    
  )
}

export default Navbar