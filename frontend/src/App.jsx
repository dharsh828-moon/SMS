import React from 'react'
import  Navbar from './components/Navbar'
import Sidebar from './components/Sidebar'
import Footer from './components/Footer'
import DashBoard from './pages/DashBoard'
import Login from './pages/Login'
import Counter from './components/Counter'
import UserInput from './components/UserInput'
import { Routes, Route } from 'react-router-dom'
import About from './components/About'
import Students from './components/Students'
import Settings from './components/Settings'
import Crash from './pages/Crash'
import Register from './pages/Register'
import AIIntegration from './pages/AiIntegration'
const App = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <div className="flex flex-1">
        <Sidebar />

        <Routes>
          <Route path="/" element={<DashBoard />} />
          <Route path="/about" element={<About />} />
          <Route path="/student" element={<Students />} />
          <Route path="/setting" element={<Settings />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register/>} />
          <Route path="/crash" element={<Crash />} />
          <Route path="/ai" element={<AIIntegration />} />
        </Routes>
      
       {/* <Counter/>*/}
      </div>

      <Footer />
      {/* <Login/> */}
      {/* <UserInput/> */}
    </div>
  )
}

export default App