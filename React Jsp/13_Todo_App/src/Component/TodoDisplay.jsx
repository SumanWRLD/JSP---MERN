import React, { useState } from 'react'

const TodoDisplay = ({tasks,deleteItem,toggleTask}) => {




    return (
        <>
            <section className="container-fluid mt-4">
                <div className="row">
                    <div className="col-6 m-auto">
                        <ol className="list-group gap-1">
                            {
                                tasks.map((task) => {
                                    return (
                                        <li className="list-group-item" key={task.id}>
                                            <input type="checkbox" className='form-check-input' checked={task.isChecked} onChange={() => toggleTask(task.id)} />
                                            <span className={`h5 ms-3 ${task.isChecked?'text-decoration-line-through text-danger':'text-success'}`}  >{task.taskName}</span>
                                            <button className="btn float-end" onClick={() => { deleteItem(task.id) }}>❌</button>
                                        </li>
                                    )
                                })
                            }
                        </ol>
                    </div>
                </div>
            </section>
        </>
    )
}

export default TodoDisplay