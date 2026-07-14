import React, { useEffect, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Navbar from './Component/Navbar'
import Form from './Component/Form'
import TodoDisplay from './Component/TodoDisplay'

function App(){

let todoList = JSON.parse(localStorage.getItem('tasks')) || [];

  



  
  let [tasks,setTasks] = useState(todoList) ;

  const setLocalstorage = ()=>{
    
  } 
  
  useEffect(() => {
    localStorage.setItem('tasks',JSON.stringify(tasks))
  }, [tasks])
  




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
                item.id === id ? { ...item, isChecked: !item.isChecked } : item
            )
        );
    }
    

  return(
      <>
        <Navbar total = {tasks.length}/>
        <Form addTask={addTask}/>
        <TodoDisplay tasks={tasks} deleteItem={deleteItem} toggleTask = {toggleTask}/>  
      </>
  )
}

export default App