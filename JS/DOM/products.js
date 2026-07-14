let item_1={"id":8,"title":"Pierced Owl Rose Gold Plated Stainless Steel Double","price":10.99,"description":"Rose Gold Plated Double Flared Tunnel Plug Earrings. Made of 316L Stainless Steel.","category":"jewelery","image":"https://fakestoreapi.com/img/51UDEzMJVpL._AC_UL640_QL65_ML3_t.png","rating":{"rate":1.9,"count":100}}

let item_2={"id":10,"title":"SanDisk SSD PLUS 1TB Internal SSD - SATA III 6 Gb/s","price":109,"description":"Easy upgrade for faster boot up, shutdown, application load and response (As compared to 5400 RPM SATA 2.5” hard drive; Based on published specifications and internal benchmarking tests using PCMark vantage scores) Boosts burst write performance, making it ideal for typical PC workloads The perfect balance of performance and reliability Read/write speeds of up to 535MB/s/450MB/s (Based on internal testing; Performance may vary depending upon drive capacity, host device, OS and application.)","category":"electronics","image":"https://fakestoreapi.com/img/61U7T1koQqL._AC_SX679_t.png","rating":{"rate":2.9,"count":470}}

let item_3={"id":12,"title":"WD 4TB Gaming Drive Works with Playstation 4 Portable External Hard Drive","price":114,"description":"Expand your PS4 gaming experience, Play anywhere Fast and easy, setup Sleek design with high capacity, 3-year manufacturer's limited warranty","category":"electronics","image":"https://fakestoreapi.com/img/61mtL65D4cL._AC_SX679_t.png","rating":{"rate":4.8,"count":400}}
let item_4={"id":18,"title":"MBJ Women's Solid Short Sleeve Boat Neck V ","price":9.85,"description":"95% RAYON 5% SPANDEX, Made in USA or Imported, Do Not Bleach, Lightweight fabric with great stretch for comfort, Ribbed on sleeves and neckline / Double stitching on bottom hem","category":"women's clothing","image":"https://fakestoreapi.com/img/71z3kpMAYsL._AC_UY879_t.png","rating":{"rate":4.7,"count":130}}





let items=[item_1,item_2,item_3,item_4];
let dispayEle=document.getElementById('display-data');

function displayItems(products){
    products.forEach(function(item)
    {
        let desc = item.description ;
        let htmlSnippet=` <div class="col-8  m-auto mb-3">
                <div class="card shadow">
                    <div class="card-body">
                        <div class="row">
                            <div class="col-4" >
                                <img src="${item.image}" alt="" class="img-fluid">
                            </div>
                            <div class="col-8 p-3">
                                <h3>${item.title}</h3>
                                <p>${desc.length<100?desc:desc.slice(0,100)+'...'}</p>
                                <h5>⭐${item.rating.rate}/5 (534)</h5>
                                <h5>$ ${item.price}</h5>
                            </div>
                
                        </div>
                    </div>
                </div>
            </div>`;  

            
    dispayEle.innerHTML+= htmlSnippet;
    }
    );
}
displayItems(items)