import React from 'react'
import { useSelector } from 'react-redux'
import axios from 'axios'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function ChangePassword() {
    const [currentPassword ,setCurrentPassword] = useState('')
    const [newPassword,setnewPassword] = useState('')
    const [message, setMessage] = useState('');
    const navigate = useNavigate()
    const handleSubmit = async (id)=>{
        
        try {
            const res = await axios.post(`http://localhost:3000/v1/user/user/profile/settings/changepassword/${id}`,{currentPassword,newPassword},{withCredentials:true})
            setMessage(res.data.message)
            setTimeout(()=>{
                navigate('/')
            },5000)
            
        } catch (error) {
            setMessage(error.response.data.message)
        }
    }
    const user = useSelector((state)=> state.auth.user)
  return (
    <div  style={{height:"600px"}}>
        <div id='changepassword'  className="container p-5">
            <div className="row">
                <div onSubmit={(e)=> { e.preventDefault(); handleSubmit(user.user._id)}} className="col-12 col-lg-12 col-md-12">
                    <h1>Change-Password</h1>
                    <form action="" className='d-flex flex-column gap-3'>
                        <input className='form-control' value={currentPassword} onChange={(e)=> setCurrentPassword(e.target.value)} placeholder='Current-Password' type="text" name="currentPassword" id="" />
                        <input className='form-control' value={newPassword} onChange={(e)=> setnewPassword(e.target.value)} placeholder='New-Password' type="text" name="newPassword" id="" />
                        <input  className='btn btn-primary w-100' type="submit" value="Change-Password" />
                    </form>
                </div>
                {message?(<p>{message}</p>):(<p></p>)}
            </div>
        </div>
        
    </div>
  )
}

export default ChangePassword

