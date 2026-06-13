import React from 'react'

const sample = [
  { course: 'Math 101', grade: 'A' },
  { course: 'CS 101', grade: 'B+' }
]

export default function Results(){
  return (
    <div className="card">
      <h3>Results</h3>
      <ul>
        {sample.map((s,i)=>(<li key={i}>{s.course}: {s.grade}</li>))}
      </ul>
    </div>
  )
}
