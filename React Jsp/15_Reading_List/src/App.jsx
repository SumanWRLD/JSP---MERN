import React, { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Navbar from './Component/Navbar'
import Input from './Component/Input'
import Display from './Component/Display'
import ThemeContext from './Component/ThemeContext'
import BookContext from './Component/BookContext'

function App(){
  let[books,setBook] =useState([])
  function addBook(newBook){
    setBook(prev=>([...prev,newBook]))
  }

  function deleteBook(id){
    setBook(prev=>(prev.filter(item=>item.id!=id)))
  }

  function toggleTick(id){
    setBook(prev=>(prev.map(item=>
      id == item.id?{...item,isChecked:!item.isChecked}:item
    )))
  }

  let [theme,setTheme] = useState(false) ;

  function toggleTheme(){
    setTheme(!theme);
  }


  return (
  <ThemeContext.Provider value={{ theme, toggleTheme }}>
    <BookContext.Provider value={{ books, addBook, deleteBook, toggleTick }}>
      
      <div className={theme ? "dark-mode min-vh-100" : "light-mode min-vh-100"}>
        <Navbar />
        <Input />
        <Display />
      </div>

    </BookContext.Provider>
  </ThemeContext.Provider>
);
}

export default App