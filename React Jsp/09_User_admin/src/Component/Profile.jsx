import React from 'react'
import Card from './Card'

const Profile = ({children }) => {
    return (
        <div className="row g-4">
            {children}
        </div>
    )
}

export default Profile ;