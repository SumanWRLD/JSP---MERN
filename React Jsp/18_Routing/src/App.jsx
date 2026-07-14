import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Navbar from './Component/Navbar'
import Home from './Component/Home'
import About from './Component/About'
import ThemeContext from './Component/ThemeContext'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import Page404 from './Component/Page404'
import Watched from '../../react-vite/src/Component/Watched'
import WatchLater from '../../react-vite/src/Component/WatchLater'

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

    

    <ThemeContext.Provider value=
    
    
    {{theme,toggleTheme,isLogin,handleLogin}}>
      <BrowserRouter>
      <Navbar></Navbar>
      <Routes>
        <Route path='/' element= {<Home />}></Route>
        <Route path='/watced' element= {<Watched />}></Route>
        <Route path='/watchlater' element={<WatchLater/>}></Route>
      </Routes>
    </BrowserRouter>
    </ThemeContext.Provider>
    </>
  )
}

export default App