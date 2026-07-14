function fetchData(){
    //creating a XMLHttpobject
    let xhr = new XMLHttpRequest() ;

    //creating a request 
    xhr.open('GET',"api",true) ;

    //send request 
    xhr.send() ;

    //handle the loading
    xhr.addEventListener('progress',function(){
        console.log('the data is loading');
        setTimeout(() => {
            //remove the loading message from the UI
        }, 1000);
    })

    //loading the data to the ui
    xhr.addEventListener('load' , function(){
        let getData = JSON.parse(xhr.response) ;

        let eachEle = ''
        getData.forEach(element => {
            eachEle+= '' ;
        });
    })


}