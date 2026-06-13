import React from 'react'
import { getUser, logout } from '../../services/auth'
import { useNavigate } from 'react-router-dom'

export default function Profile(){
  const user = getUser()
  const nav = useNavigate()
  return (
    <div className="card">
      <h3>Profile</h3>
      <div><strong>Email:</strong> {user?.email}</div>
      <div><strong>Role:</strong> {user?.role}</div>
      <div style={{marginTop:8}}>
        <button onClick={()=>{ logout(); nav('/') }}>Logout</button>
      </div>
    </div>
  )
}
