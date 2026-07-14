import React, { useState } from 'react'

const Form = ({addTask}) => {
    let[task,setTask]=useState() ;

    function handleTask(){
        if(task.length>0){
            let newTask = {
            id: Date.now() ,
            taskName: task,
            isChecked: false
        }
        addTask(newTask);
        }
        setTask('') ;
    }

  return (
    <section className="container-fluid mt-4">
        <div className="row">
            <div className="col-6 m-auto">
                <div className="input-group">
                    <input type="text" className="form-control" value={task} onChange={(e)=>{
                        setTask(e.target.value)
                    }} placeholder='Enter tasks' />
                    <button className="btn btn-warning" onClick={handleTask}
                    >Add task</button>
                </div>
            </div>
        </div>
    </section>
  )
}

export default Form