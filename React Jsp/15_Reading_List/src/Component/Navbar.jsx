import React, { useContext } from 'react'
import ThemeContext from './ThemeContext'
import BookContext from './BookContext'

function Navbar() {
  let { theme, toggleTheme } = useContext(ThemeContext);
  let { books } = useContext(BookContext);

  return (
    <nav className={`navbar ${theme ? 'bg-dark' : 'bg-light'}`}>
      <div className="container-fluid">

        <a href="#" className={`navbar-brand ${theme ? 'text-white' : 'text-dark'}`}>
          Reading List
        </a>

        <div className="d-flex align-items-center ms-auto gap-2">
          <button className={`btn ${theme ? 'btn-dark' : 'btn-light'}`}>
            Total Books: {books.length}
          </button>

          <button
            className={`btn ${theme ? 'btn-dark' : 'btn-light'}`}
            onClick={toggleTheme}
          >
            Change
          </button>
        </div>

      </div>
    </nav>
  )
}

export default Navbar