let formEle = document.getElementById('form-ele');
let inpEle = document.getElementById('input-ele') ;
let taskRender = document.getElementById('task-render') ;
let editId = null

let taskList = [] ;

formEle.addEventListener('submit', (e) => {
    e.preventDefault();

    let taskName = inpEle.value ;
    if (inpEle.value.trim() === '') return;

    if(editId){
        taskList = taskList.map((task)=>{
            if(task.id==editId){
                return {...task, name: taskName}
            }else{
                return task ;
            }
        })
        editId = null
    }
    else{
        let newObj = {id:Date.now(),name:taskName,completed:false}
        taskList.unshift(newObj);
    }
    
    inpEle.value = '';
    renderTask();
});


function renderTask(){
    let str = '' ;
    if(taskList.length==0){
        str+=`<li class='list-group-item'>Task List is empty</li>`
    }
    taskList.forEach((task)=>{

        str+=`<li class='list-group-item'>
        <input id= 'inp-check' class='form-check-input' type='checkbox' ${task.completed ? "checked" : ""}
                    onchange="toggleItem(${task.id})" >
        <span id='task-name' class='${task.completed ? "text-decoration-line-through" : ""}'>${task.name}</span>
        <button class='btn float-end me-2' id='delete-${task.id}' onclick= 'deleteTask(${task.id})'> ❌ </button>
        <button class='btn float-end' id='edit-${task.id}' onclick= 'editTask(${task.id})' > ✏️ </button>
        </li> `
    })
    taskRender.innerHTML = str ;
}

renderTask() ;


function deleteTask(id){
    taskList = taskList.filter(task=>task.id!==id) ;
    renderTask() ;
}

function toggleItem(id){
    taskList = taskList.map((task)=>{
        if(task.id === id){
            return {...task,completed:!task.completed} ;
        }else return task 
    })
    renderTask() ;
}

function editTask(id){
    for(task of taskList){
        if(task.id==id){
            inpEle.focus() ;
            inpEle.value = task.name;
            editId = task.id ;
        }
    }
    renderTask() ;
}
