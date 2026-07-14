let p1 = new Promise(function(resolve,reject){
    let isDone = true ;
    if(isDone){
        resolve(fetch('https://fakestoreapi.com/products')) ;
    }
    else{
        reject('Something went wrong')
    }
}) ;

p1.then((data) =>
{
    console.log(data);
    
})

p1.catch((err)=>{
    console.log(err) ;
})