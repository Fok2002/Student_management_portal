import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import ManageStudents from './ManageStudents'
import ManageCourses from './ManageCourses'
import UploadResults from './UploadResults'
import Analytics from './Analytics'

export default function AdminDashboard(){
  return (
    <div>
      <h2>Admin Dashboard</h2>
      <nav style={{display:'flex',gap:10}}>
        <Link to="students">Manage Students</Link>
        <Link to="courses">Manage Courses</Link>
        <Link to="upload">Upload Results</Link>
        <Link to="analytics">Analytics</Link>
      </nav>
      <Routes>
        <Route path="students" element={<ManageStudents/>} />
        <Route path="courses" element={<ManageCourses/>} />
        <Route path="upload" element={<UploadResults/>} />
        <Route path="analytics" element={<Analytics/>} />
      </Routes>
    </div>
  )
}
