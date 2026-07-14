let listItems = JSON.parse(localStorage.getItem("ListItemStorage")) || [];
let formElement = document.getElementById("form-element");
let itemElement = document.getElementById("item-element");

formElement.addEventListener("submit", (e) => {
    e.preventDefault();
    let itemName = itemElement.value;
    if (itemName == "") return;
    let newObj = { id: Date.now(), itemName: itemName,completed:false };

    listItems.unshift(newObj);
    saveToLocalStorage();
    displayItems(listItems);
    itemElement.value = "";
});
function displayItems(items) {
    const list = document.getElementById("dis-list");

    if (items.length === 0) {
        list.innerHTML = `<li class="list-group-item text-center">Empty</li>`;
        return;
    }

    let eachItem = "";

    items.forEach((item) => {
    eachItem += `
        <li class="list-group-item list-group-item-dark d-flex justify-content-between align-items-center">
            <div class="form-check">
                <input 
                    class="form-check-input"
                    type="checkbox"
                    ${item.completed ? "checked" : ""}
                    onchange="toggleItem(${item.id})"
                    id = "check-${item.id}"
                />
                <label class="form-check-label ${item.completed ? "text-decoration-line-through" : ""}">
                    <span id = "item-${item.id}">${item.itemName}</span>  
                </label>

                <form id="form-${item.id}" class ='hidden'>
                            <div>
                                <input type="text" class="form-control mb-3" id="item-element" placeholder="Enter TaskName">
                            </div>
                            <div>
                                <button type="submit" class="btn btn-dark form-control">Add Task</button>
                            </div>
                </form>


            </div>

            <div>
                <button class="btn btn-light btn-sm" onclick="updateItem(${item.id})" id = "edit-${item.id}">✏️</button>
                <button class="btn btn-light btn-sm" onclick="deleteItem(${item.id})" id = "delete-${item.id}">❌</button>
            </div>
        </li>`;
});

    list.innerHTML = eachItem;
}
displayItems(listItems);


function toggleItem(id) {
    for (let item of listItems) {
        if (item.id === id) {
            item.completed = !item.completed;
            break;
        }
    }
    saveToLocalStorage();
    displayItems(listItems);
}

//delete function

function deleteItem(id) {
    for (let item of listItems) {
        if (item.id == id) {
            let index = listItems.indexOf(item);
            listItems.splice(index, 1);
            saveToLocalStorage();
            displayItems(listItems);
        }
    }
}

//update function

function updateItem(id) {
    let span = document.getElementById(`item-${id}`)
    let form = document.getElementById(`form-${id}`)
    let input = form.querySelector("input");
    let editBtn = document.getElementById(`edit-${id}`)
    let deleteBtn = document.getElementById(`delete-${id}`)
    let checkBtn = document.getElementById(`check-${id}`)

    editBtn.classList.add("hidden");
    deleteBtn.classList.add("hidden");
    checkBtn.classList.add('hidden') ;

    span.classList.add("hidden");
    form.classList.remove("hidden");
    input.focus();

    form.addEventListener('submit',function (e) {
        e.preventDefault();
        let newValue = input.value.trim() ;
        if(input.value === '') return ;
        for (let item of listItems) {
        if (item.id === id) {
            item.itemName = newValue;
            item.completed = !item.completed ;
            break;
        }
    }
    saveToLocalStorage() ;
    displayItems(listItems);
    })
}

// function updateItem(id) {
//     for (let item of listItems) {
//         if (item.id === id) {
//             itemElement.value = item.itemName;
//             console.log(itemElement.value);
//             let index = listItems.indexOf(item);
//             listItems.splice(index, 1);
//             saveToLocalStorage();
//             displayItems(listItems);
//         }
//     }
// }

function saveToLocalStorage() {
    localStorage.setItem("ListItemStorage", JSON.stringify(listItems));
}
