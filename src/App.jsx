import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import StudentDashboard from './pages/student/StudentDashboard'
import AdminDashboard from './pages/admin/AdminDashboard'
import LecturerDashboard from './pages/lecturer/LecturerDashboard'
import NotFound from './pages/NotFound'
import { getUser } from './services/auth'

export default function App() {
  const user = getUser()

  return (
    <div>
      <nav className="main-nav">
        <Link to="/">Home</Link>
        {!user && <Link to="/login">Login</Link>}
        {!user && <Link to="/register">Register</Link>}
        {user?.role === 'student' && <Link to="/student">Student</Link>}
        {user?.role === 'admin' && <Link to="/admin">Admin</Link>}
        {user?.role === 'lecturer' && <Link to="/lecturer">Lecturer</Link>}
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<div style={{padding:20}}>Welcome to Student Portal</div>} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/student/*" element={<StudentDashboard />} />
          <Route path="/admin/*" element={<AdminDashboard />} />
          <Route path="/lecturer/*" element={<LecturerDashboard />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </div>
  )
}
