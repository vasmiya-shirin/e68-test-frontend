import React from 'react'
import { useState } from 'react'
import api from "../api"
import { useNavigate } from 'react-router-dom'

function Login() {
    let [formdata, setFormdata] = useState({
        email: "", username: "", password: ""

    })
    const nav=useNavigate()
    const handle = (e) => {
        setFormdata({ ...formdata, [e.target.name]: e.target.value })
    }
    const submit = async (e) => {
        e.preventDefault()
        try {
            const res = await api.post("/login", formdata)
            console.log(res.data.message);
            console.log(res.data.user)
            localStorage.setItem('user',JSON.stringify(res.data.user))
            if(res.data.user.usertype==="admin"){
                nav("/admin")
            }
            else{
                nav("/common")
            }

        } catch (error) {
            console.log(error.message);

        }
    }
    return (
        <div>
            <form onSubmit={submit}>
                
                <input type='email' name="email" placeholder='Email' onChange={handle} />
                <br /><br />
                <input type='text' name="username" placeholder='User name' onChange={handle} />
                <br /><br />
                <input type='password' name="password" placeholder='Password' onChange={handle} />
                <br /><br />
                
                <button type='submit'>Login</button>
            </form>
        </div>
    )
}

export default Login