import React from 'react'
import {Link} from "react-router-dom"

const Navbar = () => {
  return (
    <div className='bg-blue-300 tex-100 flex justify-between p-2'>
        <div className='text-red-500 font-bold text-2xl'>
            <h1>UsersApp</h1>
            </div>
            <div className='flex gap-4 font-bold'>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link> 
                <Link to="/users">Users</Link>
            </div>

    </div>
  )
}

export default Navbar