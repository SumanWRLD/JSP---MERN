import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Axios from 'axios'


function ProductDetails() {

  let[users,setUsers] = useState([]) ;
    useEffect(()=>{
      fetchData()
    },[]) ;
  
    async function fetchData(){
      let data = await Axios.get('https://dummyjson.com/users') ;
      setUsers(data.data.users);
      
    }
    
    const {prodid}=useParams()
  return (
    <>
        <h3>Product details for : {prodid}</h3>
        <Link to={'review'}></Link>
        <section className="container-fluid">
          <ol>
            {
          users.map(user=><li key={user.id}>{user.firstName}</li>)
        }
          </ol>
        </section>
    </>
  )
}

export default ProductDetails