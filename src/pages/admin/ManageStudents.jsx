import React from 'react'

const students = [{id:1,email:'alice@example.com'},{id:2,email:'bob@example.com'}]

export default function ManageStudents(){
  return (
    <div className="card">
      <h3>Manage Students</h3>
      <ul>
        {students.map(s=>(<li key={s.id}>{s.email}</li>))}
      </ul>
    </div>
  )
}
