import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { register } from '../../services/auth'

export default function Register(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [role, setRole] = useState('student')
  const nav = useNavigate()

  function submit(e){
    e.preventDefault()
    register({ email, password, role })
    if (role === 'student') nav('/student')
    else if (role === 'admin') nav('/admin')
    else nav('/lecturer')
  }

  return (
    <div style={{maxWidth:420}} className="card">
      <h3>Register</h3>
      <form onSubmit={submit}>
        <div>
          <label>Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label>Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <div>
          <label>Role</label>
          <select value={role} onChange={e=>setRole(e.target.value)}>
            <option value="student">Student</option>
            <option value="admin">Admin</option>
            <option value="lecturer">Lecturer</option>
          </select>
        </div>
        <div style={{marginTop:8}}>
          <button type="submit">Create account</button>
        </div>
      </form>
    </div>
  )
}
