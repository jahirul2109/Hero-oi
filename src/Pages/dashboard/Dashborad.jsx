import React, { useContext } from 'react'
import { AuthContext } from '../../Auth/AuthContext/AuthContext'

const Dashborad = () => {
    const { user } = useContext(AuthContext)
    console.log(user)
    return (
        <div className='text-red-500'>
            <h1>Hello</h1>
            <h1>Name :{user?.displayName}</h1>
            <h1>Email :{user?.email}</h1>
        </div>
    )
}

export default Dashborad