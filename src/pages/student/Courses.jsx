import React from 'react'

const courses = ['Math 101','CS 101','History 201']

export default function Courses(){
  return (
    <div className="card">
      <h3>Course Registration</h3>
      <ul>
        {courses.map((c,i)=>(<li key={i}>{c} <button style={{marginLeft:8}}>Register</button></li>))}
      </ul>
    </div>
  )
}
