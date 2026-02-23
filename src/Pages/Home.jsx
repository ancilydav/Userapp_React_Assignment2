import React from 'react'
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate=useNavigate();
  return (
    <div className='bg-yellow-300 p-20 mt-2'>
      <h2 className='text-cyan-700 text-3xl font-bold italic text-center'>Welcome To UsersApp</h2>
      <div className='flex justify-center gap-8 mt-6 '>
      <button onClick={()=>navigate("/about")}  
      className='bg-blue-500 text-white px-4 py-2 rounded'>Go to About</button>
      <button onClick={()=>navigate("/users")}  
       className='bg-blue-500 text-white px-4 py-2 rounded'>Users Page</button>
      </div>
    </div>
  )
}

export default Home;