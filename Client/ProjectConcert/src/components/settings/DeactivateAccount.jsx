import React from 'react'
import { useState } from 'react';
import axios from 'axios';
import { removeUser } from '../../Redux/user'
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
function DeactivateAccount() {
    const [password ,setPassword] = useState('')
    const [message ,setMessage] = useState('')
    const navigate = useNavigate()
    const dispatch = useDispatch()
    const user = useSelector((state)=> state.auth.user)
    const handleSubmit = async (id)=>{
        try {
            const res = await axios.post(`http://localhost:3000/v1/user/user/profile/settings/deactivate-Account/${id}`,{password},{withCredentials:true})
            setMessage(res.data.message)
            clearfun()
            setTimeout(()=>{
                dispatch(removeUser())
                navigate("/user/login/form")
                
                
            },3000)
        } catch (error) {
            setMessage(error.response.data.message)
        }
    }
    const clearfun = async () =>{
            await axios.get('http://localhost:3000/v1/user/userlogout',{withCredentials:true})
    }
    return (
    <div style={{height:"600px"}}>
        <div id='changepassword'  className="container p-5">
            <div className="row">
                <div onSubmit={(e)=> { e.preventDefault(); handleSubmit(user.user._id)}} className="col-12 col-lg-12 col-md-12">
                    <h5>Enter-Password for  Confirming Deactivation</h5>
                    <form action="" className='d-flex flex-column gap-3'>
                        <input className='form-control' value={password} onChange={(e)=> setPassword(e.target.value)} placeholder='Enter-Password' type="text" name="password" id="" />
                        <input  className='btn btn-primary w-100' type="submit" value="Deactivate" />
                    </form>
                </div>
                {message?(<p>{message}</p>):(<p></p>)}
            </div>
        </div>
    </div>
    )
}

export default DeactivateAccount