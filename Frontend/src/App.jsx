import React from 'react'
import { Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import Home from './Pages/Home'
import Login from './Pages/Login'
import SignUp from './Pages/SignUp'
import Navbar from './Components/Navbar'
import Footer from './Components/Footer'
import Dashboard from './Pages/Dashboard'
import Ticket from './Pages/Ticket'

const App = () => {
  return (
    <AuthProvider>
      <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/ticket" element={<Ticket />} />
      </Routes>
      <Footer/>
    </AuthProvider>
  )
}

export default App