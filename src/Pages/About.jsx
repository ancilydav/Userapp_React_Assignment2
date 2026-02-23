import React from 'react'
import { useNavigate } from 'react-router-dom';
const About = () => {
  const navigate=useNavigate();
  return (
    <div>
      <h1 className='text-blue-600 font-bold text-xl'> ABOUT</h1>
      <p className='text-lg'>This is a simple React application that demonstratesrouting using React Router.It allows users to navigate between pages and view individual user details using dynamic URL Parameters.</p>
      <div className='flex justify-center mt-6'>
      <button onClick={()=>navigate("/")}
       className='bg-green-500 text-white px-4 py-2 rounded'>Go to Home Page</button>
       </div>

    </div>
  )
}

export default About;