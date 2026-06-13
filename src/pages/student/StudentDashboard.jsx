import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Profile from './Profile'
import Results from './Results'
import Courses from './Courses'

export default function StudentDashboard(){
  return (
    <div>
      <h2>Student Dashboard</h2>
      <nav style={{display:'flex',gap:10}}>
        <Link to="profile">Profile</Link>
        <Link to="results">Results</Link>
        <Link to="courses">Course Registration</Link>
      </nav>

      <Routes>
        <Route path="/" element={<div style={{padding:12}}>Select a section</div>} />
        <Route path="profile" element={<Profile/>} />
        <Route path="results" element={<Results/>} />
        <Route path="courses" element={<Courses/>} />
      </Routes>
    </div>
  )
}
