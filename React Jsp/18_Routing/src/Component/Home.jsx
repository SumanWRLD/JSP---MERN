import React, { useContext } from 'react'
import DashBoard from './DashBoard'
import themecontext from './ThemeContext'

function Home() {
    let {isLogin} = useContext(themecontext)
    console.log(isLogin);
    
  return (
    <>
        <h1 className='text-center'>Home component</h1>
        {
            isLogin&&<DashBoard />
        }
    </>
  )
}

export default Home