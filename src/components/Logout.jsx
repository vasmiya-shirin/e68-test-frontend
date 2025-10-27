import React from 'react'
import { useNavigate } from 'react-router-dom'

function Logout() {
    const nav=useNavigate()
    const handlelogout=()=>{
        localStorage.removeItem("user")
        console.log("logout ")
        nav('/login')
    }
  return (
    <div>
        <button onClick={handlelogout}>Logout</button>
    </div>
  )
}

export default Logout