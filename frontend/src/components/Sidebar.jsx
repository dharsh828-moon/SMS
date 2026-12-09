import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className="flex flex-col w-48 bg-gray-200 p-5">
      <h2 className="font-bold">Menu</h2>
      <Link to="/" className="mt-3">Dashboard</Link>
      <Link to="/about" className="mt-3">About</Link>
      <Link to="/student" className="mt-3">Students</Link>
      <Link to="/setting" className="mt-3">Settings</Link>
      <Link to="/crash" className="mt-3">Crash Test</Link>
      <Link to="/ai" className="mt-3">Ask Me</Link>
    </div>
  )
}
      

export default Sidebar