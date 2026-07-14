let item = {
    id: 6,
    title: "Solid Gold Petite Micropave ",
    price: 168,
    description:
        "Satisfaction Guaranteed. Return or exchange any order within 30 days.Designed and sold by Hafeez Center in the United States. Satisfaction Guaranteed. Return or exchange any order within 30 days.",
    category: "jewelery",
    image: "https://fakestoreapi.com/img/61sbMiUnoGL._AC_UL640_QL65_ML3_t.png",
    rating: { rate: 3.9, count: 70 },
};

item = JSON.parse(JSON.stringify(item));


let renderEle = document.getElementById("render-Ele");
console.log();


let htmlSnippet = `<div class="col-4 m-auto">
                <div class="card">
                    <div class="card-body">
                        <div class="row">
                            <div class="col-4">
                                <div class="image">
                                    <img class="img-fluid "
                                    src="${item.image}"
                                    alt="">
                                </div>
                            </div>

                            <div class="col-8">
                                <div class="prod-details">
                                    <h4>${item.title}</h4>
                                    <h6>${item.description}</h6>
                                    <h6><span id="price">${item.price}</span><span>₹</span><span class="text-secondary h6">MRP</span></h6>
                                </div>
                                
                            </div
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                </div>
                </div>`;

renderEle.innerHTML = htmlSnippet ;


let counter = document.getElementById('counter');
        let c = localStorage.getItem('count') ? localStorage.getItem('count') : 0;

        counter.textContent = c;
        function plus() {
            c++;
            localStorage.setItem('count', c)
            counter.textContent = c;
        }
        function minus() {
            if (c > 0) {
                c--;
                localStorage.setItem('count', c)
                counter.textContent = c;
            }
        }