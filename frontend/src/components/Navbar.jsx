import React from 'react'
import { Link } from 'react-router-dom'
function Navbar(){
    return (
        <nav className="bg-blue-500 text-2xl p-4 text-white flex items-center gap-6">
            <h1 className="text-xl font-bold">student Management System</h1>
            <Link to="/" className="mt-3 " >Dashboard</Link>
            <Link to="/about" className="mt-3">About</Link>
            <Link to="/student" className="mt-3">Students</Link>
            <Link to="/setting" className="mt-3">Settings</Link>
            <Link to="/login" className="mt-3">Login</Link>
            <Link to="/register" className="mt-3">Register</Link>
        </nav>
    )
}

export default Navbar