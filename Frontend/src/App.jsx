import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './Navigation/Dashboard'
import Navbar from './Navigation/Navbar'
import Signup from './Component/Signup'
import Login from './Component/Login'
export default function App() {
  return (
    <div>
      <BrowserRouter>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Dashboard/>} />
        <Route path='/signup' element={<Signup/>} />
        <Route path='/login' element={<Login/>} />
      </Routes>
      </BrowserRouter>
    </div>
  )
}
