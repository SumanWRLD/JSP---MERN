import React, { useEffect, useState } from 'react'


function useFetch(url){
    let[data,setData]= useState([]);
    let[loader,setLoader] = useState(true);
    let[error,setError] = useState(false) ;

    useEffect(() => {
      fetchData(url) ;
    },[url])

    
    async function fetchData(url){
        try{
            let res = await fetch(url); 
            let data = await res.json();
            setData(data) ;
            setLoader(false) ;
        }
        catch(err){
            setError(err.message); 
            setLoader(false);
        }
    }
    console.log(data);
    
    return [data,loader,error] ;
}

export default useFetch ;