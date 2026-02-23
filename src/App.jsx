import React from 'react'
import { Routes,Route } from 'react-router-dom'
import Navbar from './Components/Navbar'
import Home from "./Pages/Home"
import About from "./Pages/About"
import Userdetails from "./Pages/Userdetails"
import Users from "./Pages/Users"



const App = () => {
  return ( 
    <div>
      <Navbar/>
      <Routes>
        <Route path='/'element={<Home/>}/>
        <Route path='/about'element={<About/>}/>
        <Route path='/users' element={<Users/>}/>
        <Route path='/users/:id' element={<Userdetails/>}/>
      </Routes>
    </div>
  )
}

export default App;