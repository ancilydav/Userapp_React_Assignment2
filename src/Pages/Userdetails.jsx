
import { useNavigate, useParams } from 'react-router-dom'
import {users} from '../userslist';

const Userdetails = () => {
  const{id}=useParams();
  const navigate=useNavigate();

  const  user= users.find((user)=>user.id===Number(id));
  if (!user) {
    return <h2>User not found</h2>
  }
  return (
    <div>
      <h1>User details</h1>
      <p>Name:{user.name}</p>
      <p>Email:{user.email}</p>
      <button onClick={()=>navigate("/users")}
      className='bg-cyan-500 text-white px-4 py-2' >Go Back
      </button>


    </div>
  )
}

export default Userdetails;