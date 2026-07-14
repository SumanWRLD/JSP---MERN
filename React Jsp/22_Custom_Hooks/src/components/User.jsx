import React, { useEffect, useState } from 'react'
import useFetch from './UseFectch'

function User() {
    let [data,loader,error] =useFetch('https://dummyjson.com/users');
    
  return (
    <>
    <h1>User component </h1>
    {
        <ul className="list-group">
            {
                data?.users?.map(data=>
                    <li className='list-group-item'>{data.username}</li>
                    
                )
            }
        </ul>
    }
    
    </>
  )
}

export default User