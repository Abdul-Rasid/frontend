import React, { useContext, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { MyThemeContext } from '../App'
import { keepLoggedIn, login } from '../api/userApi'

const Login = () => {
  let theme = useContext(MyThemeContext)
  let [email, setEmail] = useState('')
  let [password, setPassword] = useState('')
  
  const navigate = useNavigate()

  const handleLogin = e =>{
    e.preventDefault()
    login(email,password)
      .then((data) => {
          if(data.error){
            alert(data.error)
          }
          else{
            keepLoggedIn(data)
            // alert("Login successfully")
            if(data.role == 1){
              navigate('/admin/dashboard')
            }
            else{
              navigate('/')
            }
          }
      })
  }
  
  return (
    <>
    <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row-reverse bg-slate-50">
            <div className="text-center lg:text-left lg:order-2">
            <h1 className="text-5xl font-bold">Login now!</h1>
            <p className="py-6 md:px-50 lg:px-20 xl:px-40">
                Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                quasi. In deleniti eaque aut repudiandae et a id nisi.
            </p>
            </div>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl lg:order-1">
            <div className="card-body">
                <fieldset className="fieldset p-2">
                <label className="label text-2xl" >Email</label>
                <input type="email" className="input text-white w-full text-lg!" placeholder="Email" onChange={e=>setEmail(e.target.value)}/>
                <label className="label">Password</label>
                <input type="password" className="input text-white w-full text-lg!" placeholder="Password" onChange={e=>setPassword(e.target.value)}/>
                <div><a className="link link-hover text-lg">Forgot password?</a></div>
                <button className={`btn mt-4 ${theme}-btn`} onClick={handleLogin}>Login</button>
                <span>Already have an account? <Link to='/register'>Regitser</Link></span>
                </fieldset>
            </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Login