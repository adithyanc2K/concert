import React from 'react'
import GIF from '../../images/signup.gif'
import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
function signupForm() {

     const [message ,setMessage] = useState('')
     const [username ,setUsername] = useState('')
     const [password ,setPassword] = useState('')
     const [email ,setEmail] = useState('')
     const [confirmpassword ,setConfirmpassword] = useState('')
      const [profilepic, setProfilepic] = useState(null);
const navigate = useNavigate()

const handleSubmit = async (event)=>{
    event.preventDefault()
    try {
        const formData = new FormData();
      formData.append("username", username);
      formData.append("email", email);
      formData.append("password", password);
      formData.append("confirmpassword", confirmpassword);
      if (profilepic) formData.append("profilepic", profilepic);

        const res = await axios.post('http://localhost:3000/v1/user/signupUser',formData,{withCredentials: true })
        console.log("Signup success:", res.data);
        navigate("/user/login/form")
    } catch (error) {
        if (error.response && error.response.data && error.response.data.message) {
            setMessage(error.response.data.message);  
        } else {
            setMessage(error.message);  
        }
    }
}

  return (
    
    <div>
        <div id='signup' style={{height:"600px"}} className="container p-5">
            <div className="row">
                <div className="col-12 d-none d-lg-flex col-lg-6">
                <img className='w-100 h-100 rounded' src={GIF} alt="" />
                </div>
                <div className="col-12 col-lg-6">
                    <div  className="d-flex justify-content-center align-items-center flex-wrap">
                            <h1  id="h1" className="me-2 fw-bold" style={{ color: "#0691AE" ,fontSize:"3rem"}}>Beat</h1>
                            <h1 style={{fontSize:"3rem"}} className="text-white fw-bold ">Rush</h1>
                    </div>
                    <div  className="d-flex justify-content-center align-items-center flex-wrap">
                            <h2>Signup Form</h2>
                    </div>
                    <form encType="multipart/form-data" action="" onSubmit={handleSubmit}>
                        <div className='mt-4'>
                            <input className='form-control' type="text" placeholder='username' name="username" value={username} onChange={(event)=> setUsername(event.target.value)} id="" />
                        </div>
                        <div className='mt-4'>
                            <input className='form-control' type="email" placeholder='email' name="email" value={email} onChange={(event)=> setEmail(event.target.value)} id="" />
                        </div>
                        <div className='mt-4'>
                            <input className='form-control' type="file" placeholder='' name="profilepic"  onChange={(event)=> setProfilepic(event.target.files[0])} id="" />
                        </div>
                        <div className='mt-4'>
                            <input className='form-control' type="password" placeholder='password' name="password" value={password} onChange={(event)=> setPassword(event.target.value)} id="" />
                        </div>
                        <div className='mt-4'>
                            <input className='form-control' type="password" placeholder='confirm-Password' name="confirmpassword" value={confirmpassword} onChange={(event)=> setConfirmpassword(event.target.value)} id="" />
                        </div>
                        <div className='mt-4'>
                            <input type="submit" className='btn w-100 bg-primary' value="Signup" />  
                        </div>
                        
                    </form>
                    {
                        message && message.length>0?(<p className='p-2 text-danger'>{message}</p>):(<p></p>)
                    }
                    <hr />
                    <span>Already have an account?</span><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z"/></svg><Link to={'/user/login/form'} className='text-decoration-none text-warning'>Login</Link>
                </div>
                
            </div>
        </div>
    </div>
  )
}

export default signupForm