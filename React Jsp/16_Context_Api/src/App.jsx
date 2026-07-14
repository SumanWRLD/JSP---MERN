import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Navbar from './Component/Navbar'
import Home from './Component/Home'
import About from './Component/About'
import ThemeContext from './Component/ThemeContext'

function App(){

  let[isLogin,setLogin] = useState(false) ;
  let[theme,setTheme] = useState(false) ;

  let toggleTheme = () =>{
    setTheme(!theme)
  }

  function handleLogin(){
    setLogin(!isLogin) ;
  }
  return(
    <>

    <ThemeContext.Provider value={{theme,toggleTheme,isLogin,handleLogin}}>
      <Navbar />
      <Home />
      <About />
    </ThemeContext.Provider>
    </>
  )
}

export default App