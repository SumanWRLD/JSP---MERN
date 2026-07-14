import React, { useCallback, useContext } from 'react'
import themecontext from './ThemeContext'

function About() {
    let{theme,toggleTheme} = useContext(themecontext)
  return (
    <section className="container-fluid m-4">
        <div className="row">
            <div className="col-4 m-auto">
                <div className={`card ${theme?'bg-dark text-white':'bg-light'}`}>
                    <div className="card-body">
                        <h5>About component</h5>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aperiam rem officia vero fuga fugit. Harum adipisci modi recusandae quisquam inventore.</p>
                    </div>
                    <div className="card-footer">
                        <button className={`btn ${theme?'btn-light text-dark':'btn-dark text-white'}`} onClick={toggleTheme}>
                            Change Theme
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>
  )
}

export default About