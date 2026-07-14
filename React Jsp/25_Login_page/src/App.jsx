import React, { use, useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './components/Navbar'
import Login from './components/Login'
import Dashboard from './components/Dashboard';
import Home from './components/Home';
import Register from './components/Register'


function App(){
  let usersData = JSON.parse(localStorage.getItem('users'))|| [{ usn: 'admin', pass: 'admin@123', email: 'admin@gmail.com' }]
  let [users, setUsers] = useState(usersData);
  let [login, setLogin] = useState(false);

  useEffect(()=>{
    savetoLocal()
  },[users])

  function checkPass(inpData) {
    let { usn, pass, email } = inpData;
    let findData = users.some(user => 
      user.usn === usn&& user.email === email&&user.pass === pass
    )
    console.log(findData);
    
    if (findData) {
      setLogin(true);
    }
    else {
      alert('wrong credentials');
      console.log(login);
    }
  }

  function addUser(data) {
    console.log(data);
    let { usn, email } = data;
    let existingUser =users.some(user => 
      user.usn === usn || user.email === email
    )
    console.log(existingUser);
    if(existingUser) return ;
    setUsers(prev => ([...prev, data]))
    setLogin(true)
    console.log(users);
  }

  function savetoLocal(){
    localStorage.setItem('users',JSON.stringify(users))
  }

  return (
    <>
      <BrowserRouter>
        <Navbar></Navbar>
        <Routes>
          <Route path='/' element={<Login checkPass={checkPass} login={login} />}></Route>
          <Route path='/dashboard' element={<Dashboard />}></Route>
          <Route path='/home' element={<Home />}></Route>
          <Route path='/register' element={<Register addUser={addUser} login = {login} />}></Route>
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
