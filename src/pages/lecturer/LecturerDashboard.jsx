import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import EnterGrades from './EnterGrades'
import ViewStudents from './ViewStudents'

export default function LecturerDashboard(){
  return (
    <div>
      <h2>Lecturer Dashboard</h2>
      <nav style={{display:'flex',gap:10}}>
        <Link to="grades">Enter Grades</Link>
        <Link to="students">View Students</Link>
      </nav>
      <Routes>
        <Route path="grades" element={<EnterGrades/>} />
        <Route path="students" element={<ViewStudents/>} />
      </Routes>
    </div>
  )
}
