import React from 'react'
import {users} from "../userslist"
import {useNavigate } from 'react-router-dom';

function Users (){
  const navigate=useNavigate();
  return (
    <div className='p-6'>
      <h1 className='text-2xl font-bold text-center mb-6 text-orange-700'>Users List</h1>
      <div className='grid md:grid-cols-3 gap-6'>
        {users.map((user)=>(
          <div
          key={user.id}
          className='bg-white shadow-md rounded-lg p-3 text-center'>
            <h2 className='text-lg font-semibold'>{user.name}</h2>
            <div className='mt-5'>
            <button onClick={()=>navigate(`/users/${user.id}`)}
            className='bg-blue-500 hover:bg-blue-700 text-white px-4 py-2 rounded'>View Details</button>
            </div>
            </div>

        

        ))

        
          
}

      </div>
</div>
  );
}

export default Users;