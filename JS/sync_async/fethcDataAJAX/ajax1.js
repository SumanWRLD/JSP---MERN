function fetchData(){
    // Create a XMLhttpRequest object
    let xhr = new XMLHttpRequest() ;

    //Create a request 
    xhr.open('GET','https://fakestoreapi.com/products',true) ;

    //send the request
    xhr.send() ;

    // Once request has been sent, then it may take some time to load the data, meanwhile we need to print loader message

    xhr.addEventListener('progress',function(){
        document.getElementById('loader-msg').innerText = 'Data is loading...'

        setTimeout(() => {
            document.getElementById('loader-msg').remove() ;
        }, 1000);
    })

    xhr.addEventListener('load',function(){
        let getData = JSON.parse(xhr.responseText) ;
        console.log(getData[1]);
        
        let eachEle = '' ;

        for(let item of getData){
            let {category,rating,price,image} = item ;
            eachEle+=`<div class="col-3 mb-3">
                <div class="card shadow text-center">
                    <img src="${image}" alt="" class="image-fluid">
                    <h3>${category}</h3>
                    <h4>⭐${rating.rate}</h4>
                    <h5>₹${price}</h5>
                </div>
            </div>`
        }

        document.getElementById('display-data').innerHTML = eachEle ;
        
    })
}

fetchData() ;