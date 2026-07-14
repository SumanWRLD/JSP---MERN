import React from 'react'
import Button from './Button'

const Navbar = ({ totalUsers }) => {

    return (
        <>
            <nav className="navbar navbar-expand- bg-warning px-2">
                <a className="navbar-brand" href="#">Navbar</a>
                <Button>total User: {totalUsers}</Button>
            </nav>
        </>
    )
}

export default Navbar;