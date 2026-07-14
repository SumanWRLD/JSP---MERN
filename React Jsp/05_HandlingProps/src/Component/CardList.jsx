import React from 'react'
import Card from './Card'

let data1 = { imgurl: 'https://images.unsplash.com/photo-1654110455429-cf322b40a906?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Allen', age: 25 }

let data2 = { imgurl: 'https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Stuat', age: 23 }

let data3 = { imgurl: 'https://images.unsplash.com/photo-1619895862022-09114b41f16f?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D', name: 'Jenny', age: 24 }

const CardList = () => {
  return (
    <>
      <div className="row g-5">
        <Card data={data1} />
        <Card data={data2} />
        <Card data={data3} />
        <Card data={data3} />
        <Card data={data3} />
        <Card data={data3} />
      </div>
    </>
  )
}

export default CardList;