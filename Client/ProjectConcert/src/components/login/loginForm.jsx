import React from 'react'
import GIF1 from '../../images/poster1.jpg'
import GIF2 from '../../images/poster2.jpg'
import GIF3 from '../../images/poster3.jpg'
import axios from 'axios'
import { useState  } from 'react'
import {useDispatch, useSelector} from 'react-redux'
import { setUser } from '../../Redux/user'
import { useNavigate } from 'react-router-dom'
function LoginForm() {
    const [email,setEmail] = useState('')
    const [password,setPassword] = useState('')
    const [message ,setMessage] = useState('')
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const handleSubmit = async (event)=>{
        event.preventDefault()
      
        try {
            const payload = {
            email,
            password
        }
            const res = await axios.post('http://localhost:3000/v1/user/userlogin',payload,{withCredentials: true })
            console.log("Data--->",res.data)
            dispatch(setUser(res.data))
            if(res.data.user.role === "admin"){
                navigate("/admin")
            }else{
                navigate("/")
            }
            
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
        <div style={{height:"600px"}} id='login' className="container p-5">
            <div className="row d-flex justify-content-center align-items-center">
                <div style={{height:"400px",width:"400px"}} className="col-12 d-none d-lg-flex col-lg-6">
                                        <div id="carouselExample" class="carousel slide">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img  src={GIF1} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img  src={GIF2} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={GIF3} class="d-block w-100" alt="..."/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
                </div>
                <div className="col-12  col-lg-6">
                    <div  className="d-flex justify-content-center align-items-center flex-wrap">
                            <h1  id="h1" className="me-2 fw-bold" style={{ color: "#0691AE" ,fontSize:"3rem"}}>Beat</h1>
                            <h1 style={{fontSize:"3rem"}} className="text-white fw-bold ">Rush</h1>
                    </div>
                    <div  className="d-flex justify-content-center align-items-center flex-wrap">
                            <h2>Login Form</h2>
                    </div>
                    <form action="" onSubmit={handleSubmit}>
                        <div className="mt-4">
                            <input placeholder='E-mail' className='form-control' value={email} onChange={(event)=>setEmail(event.target.value)} type="email" name="email" id="" />
                        </div>
                        <div className="mt-4">
                            <input placeholder='Password' className='form-control' value={password} onChange={(event)=> setPassword(event.target.value)} type="password" name="password" id="" />
                        </div>
                        <div className="mt-4">
                            <input className='btn w-100 bg-primary' type="submit" value="Login" />
                        </div>
                    </form>
                    {message && message.length>0?(<p>{message}</p>):(<p></p>)}
                </div>
            </div>
        </div>
    </div>
  )
}

export default LoginForm