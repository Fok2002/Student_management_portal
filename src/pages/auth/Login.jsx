import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../../services/auth'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState('')
  const nav = useNavigate()

  function submit(e){
    e.preventDefault()
    const u = login({ email, password })
    if (u) {
      if (u.role === 'student') nav('/student')
      else if (u.role === 'admin') nav('/admin')
      else if (u.role === 'lecturer') nav('/lecturer')
    } else setErr('Invalid credentials')
  }

  return (
    <div style={{maxWidth:420}} className="card">
      <h3>Login</h3>
      <form onSubmit={submit}>
        <div>
          <label>Email</label>
          <input value={email} onChange={e=>setEmail(e.target.value)} />
        </div>
        <div>
          <label>Password</label>
          <input type="password" value={password} onChange={e=>setPassword(e.target.value)} />
        </div>
        <div style={{marginTop:8}}>
          <button type="submit">Login</button>
        </div>
        {err && <div style={{color:'red'}}>{err}</div>}
      </form>
    </div>
  )
}
