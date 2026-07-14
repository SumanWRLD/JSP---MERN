let item_1={"id":1,"title":"Pierced Owl Rose Gold Plated Stainless Steel Double","price":10.99,"description":"Rose Gold Plated Double Flared Tunnel Plug Earrings. Made of 316L Stainless Steel.","category":"jewelery","image":"https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_t.png","rating":{"rate":1.9,"count":100},"quantity":1}

let item_2={"id":2,"title":"SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s","price":109,"description":"Easy upgrade for faster boot up, shutdown, application load and response (As compared to 5400 RPM SATA 2.5” hard drive; Based on published specifications and internal benchmarking tests using PCMark vantage scores) Boosts burst write performance, making it ideal for typical PC workloads The perfect balance of performance and reliability Read/write speeds of up to 535MB/s/450MB/s (Based on internal testing; Performance may vary depending upon drive capacity, host device, OS and application.)","category":"electronics","image":"https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_t.png","rating":{"rate":2.9,"count":470},"quantity":1}

let item_3={"id":3,"title":"WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive","price":114,"description":"Expand your PS4 gaming experience, Play anywhere Fast and easy, setup Sleek design with high capacity, 3-year manufacturer's limited warranty","category":"electronics","image":"https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_t.png","rating":{"rate":4.8,"count":400},"quantity":1}
let item_4={"id":4,"title":"MBJ Women's Solid Short Sleeve Boat Neck V ","price":9.85,"description":"95% RAYON 5% SPANDEX, Made in USA or Imported, Do Not Bleach, Lightweight fabric with great stretch for comfort, Ribbed on sleeves and neckline / Double stitching on bottom hem","category":"women's clothing","image":"https://fakestoreapi.com/img/71z3kpMAYsL._AC_UY879_t.png","rating":{"rate":4.7,"count":130},"quantity":1}





let items=[item_1,item_2,item_3,item_4];
let dispayEle=document.getElementById('display-data');

function displayItems(products){
    let htmlSnippet= "" ;
    let cartCheckout = "" ;
    let p=0;
    products.forEach(function(item){
        p+=Math.trunc(item.price * item.quantity);
        htmlSnippet +=`<div class="col-3">
                        <div class="card shadow">
                        <div class="card-header">
                            <img src="${item.image}" alt="">
                        </div>
                        <div class="card-body">
                            <h3>${item.category}</h3>
                            <h4>Rating & reviews : ${item.rating.rate}⭐/5</h4>
                            <h3>Price : ${Math.trunc(item.price)}$</h3>
                            <div class = 'btn-group'>
                                <button class="btn btn-sm btn-primary " onclick= "decQty(${item.id})">➖</button>
                                <span class = "btn btn-sm">${item.quantity}</span>
                                <button class="btn btn-sm btn-primary" onclick= "incQty(${item.id})" >➕</button> </div>
                            <h3> total Price: ${Math.trunc(item.price) * item.quantity}$ </h3>
                        </div>
                    </div>
                </div>
                
                `; 
                
                
            }
        );

        console.log(p);
    dispayEle.innerHTML = htmlSnippet;
    dispayEle.innerHTML +=`<div class="row">
                <div class="col">
                    <div class="card-head text-end ">  <h1> Total price : ${p}  </h1>   </div>
                </div>

            </div>`

}
displayItems(items) ;
function incQty(id){
    let newArr = [] ;
    for(let item of items){
        if(item.id == id){
            let newObj = {...item ,quantity:++item.quantity}
            newArr.push(newObj)
        }
        else{
            newArr.push(item) ;
        }
    }
    displayItems(newArr) ;
}

function decQty(id){
    let newArr = items.map(item=>{
        if(item.id == id) return {...item, quantity:(item.quantity)>1?--item.quantity:1}
        else return item ;
    })

    displayItems(newArr) ;
}
