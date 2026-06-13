import React from 'react'

const courses = ['Math 101','CS 101']

export default function ManageCourses(){
  return (
    <div className="card">
      <h3>Manage Courses</h3>
      <ul>
        {courses.map((c,i)=>(<li key={i}>{c}</li>))}
      </ul>
    </div>
  )
}
