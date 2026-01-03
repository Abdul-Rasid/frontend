import React, { useState } from 'react'
import { data, Link, useNavigate, } from 'react-router-dom'
import { register } from '../api/userApi'

const navigate = useNavigate()

const Register = () => {
let [username,setUsername] = useState('')
let [email,setEmail] = useState('')
let [password,setPassword] = useState('')

const handleSubmit = e => {
  e.preventDefault()
  register(username,email,password)
  .then(data=>{
    if(data.error){
      alert(data.error)
    }
    else{
      // alert("User registered successfully")
      alert(data.message)
      navigate('/')
      setUsername('')
      setEmail('')
      setPassword('')
     
    }
  })
}
  return (
    <>
    <div className="hero bg-base-200 min-h-screen">
        <div className="hero-content flex-col lg:flex-row-reverse bg-slate-50">
            <div className="text-center lg:text-left w-1/2">
            <h1 className="text-5xl font-bold">Register</h1>
            <p className="py-6 md:px-20 lg:px-10 xl:px-30">
                Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                quasi. In deleniti eaque aut repudiandae et a id nisi.
            </p>
            </div>
            <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl md:w-1/2">
            <div className="card-body">
                <fieldset className="fieldset p-2">
                  {/* <label className="label text-xl" htmlFor='fname'>First Name</label>
                  <input type="text" className="input text-white w-full text-lg!" placeholder="First Name" />

                  <label className="label text-xl" htmlFor='lname'>Last Name</label>
                  <input type="text" className="input text-white w-full text-lg!" placeholder="Last Name" />

                  <label className= "label text-xl" htmlFor="dob">Date of Birth</label>
                  <input type="date" className='input w-full text-lg! text-white' id='dob'/>

                  <label className= "label text-xl ">Gender</label>
                  <div className='flex justify-evenly'>
                    <div>
                      <input type="radio" id='male' name="gender"/>
                      <label htmlFor="male" className='label text-xl' >Male</label>
                    </div>
                    <div>
                      <input type="radio" id='female' name="gender"/>
                      <label htmlFor="female" className='label text-xl' >Female</label>
                    </div>
                    <div>
                      <input type="radio" id='other' name="gender"/>
                      <label htmlFor="other" className='label text-xl' >Other</label>
                    </div>
                  </div>

                  <label className='label text-xl'htmlFor='add'>Addresss(City)</label>
                  <select id="add" className='text-lg! select text-white'>
                    <option value="" className='text-white'disabled selected>Choose Your City</option>
                    <option value="ktm" className='text-white'>Kathmandu</option>
                    <option value="bkt" className='text-white'>Bhaktaput</option>
                    <option value="lal" className='text-white'>Lalitpur</option>
                    <option value="pok" className='text-white'>Pokhara</option>
                    <option value="bir" className='text-white'>Birgunj</option>
                  </select>

                   <label className='label text-xl'htmlFor='add'>Description</label>
                   <textarea name="" id="" className='text-area  w-full text-lg! resize-none' rows={4}></textarea>

                   <label className="label text-xl">Photo</label>
                  <input type="file" className="file-input text-white w-full text-lg!" placeholder="Email" /> */}

                  <label className="label text-xl" htmlFor='fname'>Username</label>
                  <input type="text" className="input text-white w-full text-lg!" placeholder="Name" id='username' onChange={e=>setUsername(e.target.value)} value={username}/>

                  <label className="label text-xl">Email</label>
                  <input type="email" className="input text-white w-full text-lg!" placeholder="Email" onChange={e=>setEmail(e.target.value)} value={email}/>

                  <label className="label">Password</label>
                  <input type="password" className="input text-white w-full text-lg!" placeholder="Password" onChange={e=>setPassword(e.target.value)} value={password}/>

                  <div>
                    <input type="checkbox" id='checkbox' className='me-1 text-lg'/>
                    <span span = 'text-xl'>I accept the terms and conditions.</span>
                  </div>
                  <br />
                  <button className="btn btn-primary mt-4"onClick={handleSubmit} >Register</button>
                  <span>Already have an account? <Link to='/login'>Login</Link></span>
                </fieldset>
            </div>
            </div>
        </div>
    </div>
    </>
  )
}

export default Register
