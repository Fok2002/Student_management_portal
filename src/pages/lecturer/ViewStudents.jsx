import React from 'react'

const students = [{id:1,email:'s1@example.com'},{id:2,email:'s2@example.com'}]

export default function ViewStudents(){
  return (
    <div className="card">
      <h3>Students</h3>
      <ul>
        {students.map(s=>(<li key={s.id}>{s.email}</li>))}
      </ul>
    </div>
  )
}
