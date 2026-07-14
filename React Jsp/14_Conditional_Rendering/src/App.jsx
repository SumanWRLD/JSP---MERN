import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Navbar from './Component/Navbar'
import Form from './Component/Form'
import TodoDisplay from './Component/TodoDisplay'

function App(){

  let todoList = [
] ;

  let [login,setLogin] =useState(false) ;

  
  let [tasks,setTasks] = useState(todoList) ;
  function addTask(newTask){
    setTasks(prev=>([...prev,newTask]))
  }

  function deleteItem(id) {
        setTasks(tasks=>(tasks.filter((task)=>{
            return task.id!=id ;
        })))
    }

    function toggleTask(id) {
        setTasks((tasks) =>
            tasks.map((item) =>
                item.id === id ? {...item, isChecked: !item.isChecked } : item
            )
        );
    }

    function toggleLogin(){
      setLogin(prev=>(!prev))
    }
  return(
      <>
        <Navbar login={login} toggleLogin={toggleLogin} total={tasks.length}/>
          {login?<>
          <Form addTask={addTask}/>
        <TodoDisplay tasks={tasks} deleteItem={deleteItem} toggleTask = {toggleTask}/>
          </>:<><h1 className='text-center'>Please Log in</h1></>}
      </>
  )
}

export default App