import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import SignIn from './Pages/SignIn'
import SignUp from './Pages/SignUp'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Dashboard from './Pages/Dashboard'
import Ticket from './Pages/Ticket'
const App = () => {
  return (
    <>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/ticket" element={<Ticket />} />
    </Routes>
    <Footer/>
    </>
  )
}

export default App