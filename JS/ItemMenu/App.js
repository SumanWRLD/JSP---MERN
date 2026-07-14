let inpName = document.getElementById('inp-name') ;
let inpPrice = document.getElementById('inp-price') ;
let inpType = document.getElementById('inp-type') ;
let formEle = document.getElementById('form-ele') ;
let vegList = document.getElementById('veg-list')
let nonVegList = document.getElementById('non-veg-list')

const vegMenu = JSON.parse(localStorage.getItem('vegMenu'))|| [] ;
const nonVegMenu = JSON.parse(localStorage.getItem('nonVegMenu'))|| [] ;

formEle.addEventListener('submit',(e)=>{
    e.preventDefault() ;
    let itemName = inpName.value.trim() ;
    let itemPrice = inpPrice.value.trim() ;

    let itemType = inpType.value ;

    if(itemName===''||itemPrice===''||itemType =='') return ;
    if(vegMenu.find(veg=>veg.itemName==itemName)||nonVegMenu.find(veg=>veg.itemName==itemName)){
        alert('Item already exist')
        return ;
    }
    let itemObj = {id : Date.now(),itemName,itemPrice,itemType} ;

    if(itemType == 'veg'){
        vegMenu.unshift(itemObj); 
        vegMenuRender()
        vegAddTolocalStorage() ;
        inpName.value=''
        inpPrice.value=''
    }else{
        nonVegMenu.unshift(itemObj) ;
        nonvVegMenuRender()
        nonVegAddTolocalStorage()
        inpName.value=''
        inpPrice.value=''
    }
})


function vegMenuRender(){
    let str = ''
    vegMenu.forEach((item)=>{
        str+=`<li class="list-group-item d-flex justify-content-between">
                        <span>${item.itemName}</span>
                        <span>${item.itemPrice}</span>
        </li>`
    })
    console.log(str);
    
    vegList.innerHTML = str ;
}

function nonvVegMenuRender(){
    let str = ''
    nonVegMenu.forEach((item)=>{
        str+=`<li class="list-group-item d-flex justify-content-between">
                        <span>${item.itemName}</span>
                        <span>${item.itemPrice}</span>
        </li>`
    })
    console.log(str);
    
    nonVegList.innerHTML = str ;
}

function vegAddTolocalStorage(){
    localStorage.setItem('vegMenu', JSON.stringify(vegMenu)) ;
}

function nonVegAddTolocalStorage(){
    localStorage.setItem('nonVegMenu', JSON.stringify(nonVegMenu)) ;
}

