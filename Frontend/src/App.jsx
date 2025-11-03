import React from 'react'
import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Login3 from './Login/Login'
import Register from './Register/Register'
import UserDashboard from './UserDashboard/UserDashboard'

// 👇 This inner component handles the route transitions
const AnimatedRoutes = () => {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        {/* Redirect root "/" to login */}
        <Route path="/" element={<Navigate to="/login" />} />
        <Route path="/login" element={<Login3 />} />
        <Route path="/register" element={<Register />} />
        <Route path="/user-dashboard" element={<UserDashboard />} />
        
      </Routes>
    </AnimatePresence>
  )
}

const App = () => {
  return (
    <Router>
      <AnimatedRoutes />
    
   
    </Router>
  )
}

export default App
