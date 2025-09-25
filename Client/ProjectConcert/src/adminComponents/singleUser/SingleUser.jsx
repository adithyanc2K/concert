import React from 'react'
import axios from 'axios'
import { useLoaderData, useNavigate } from 'react-router-dom'
import { useState } from 'react'
import Inactive from '../userStatus/Inactive'
import Active from '../userStatus/Active'
export async function loader({params}){
    const res = await axios.get(`http://localhost:3000/v1/admin/singleuser/${params.id}`,{withCredentials:true})
    console.log("USER-->",res.data.user)
    return {user:res.data.user}
}
function SingleUser() { 
    const user = useLoaderData()
    const navigate = useNavigate()
    const[message,setMessage] = useState('')
    const deactivateUser = async (id)=>{
        try {
            setMessage("Deactivating User Account....")
            const userDeactivate = await axios.post(`http://localhost:3000/v1/admin/deactivate-user-account/${id}`,{withCredentials:true})
            setTimeout(()=>{
                    
                    setMessage(userDeactivate.data.message)
            },4000)
                setTimeout(()=>{
                    navigate('/admin/getAllUsers')
                },8000)
        } catch (error) {
            setMessage(error.response.data.message)
        }
    }

    const activateUser = async (id)=>{
        try {
            setMessage("Activating User Account....")
            const useractivate = await axios.post(`http://localhost:3000/v1/admin/activate-user-account/${id}`,{withCredentials:true})
            setTimeout(()=>{
                setMessage(useractivate.data.message)
            },4000)
            
                setTimeout(()=>{
                    navigate('/admin/getAllUsers')
                },8000)
        } catch (error) {
            setMessage(error.response.data.message)
        }
    }

    const UserAccountdel = async (id)=>{
        try {
            console.log("ID---->",id)
            setMessage("Deleting User Account...")
            const userdeletion = await axios.delete(`http://localhost:3000/v1/admin/delete-user-account/${id}`,{withCredentials:true})
            setTimeout(()=>{
                setMessage(userdeletion.data.message)
            },4000)
                setTimeout(()=>{
                navigate('/admin/getAllUsers')
                },8000)
        } catch (error) {
            setMessage(error.response.data.message)
        }
    }
  return (
    <div style={{height:"700px",backgroundColor:"black"}}>
            <div className="container p-5">
                <div className="row">
                    <div className="col-12 col-md-6 col-lg-5 ">
                        <h1>{user.user.username}</h1>
                        <img style={{width:"100%", margin:"5px" ,height:"300px",objectFit:"cover"}} src={user.user.profilepic} alt="" />
                    </div>
                     <div className="col-12 col-md-6 col-lg-7 d-flex flex-column justify-content-center align-items-center ">
                        <div className=''>
                            <h6>User-Status: {user.user.isActive}{user.user.isActive === false? <Inactive />:<Active/>}</h6>
                            <span>Email: {user.user.email}</span><br></br>
                            <span>Created At: {new Date(user.user.createdAt).toLocaleString()}</span>
                            
                                {
                                    user.user.isActive === false? 
                                    <div className="buttons d-flex gap-3 p-2"> 
                                    <button onClick={()=>activateUser(user.user._id)} className='btn bg-primary'>Activate-User</button>
                                    <button  onClick={()=>UserAccountdel(user.user._id)} className='btn bg-danger'>Delete-User</button>
                                
                                    </div>
                                    :<div className="buttons d-flex gap-3 p-2"> 
                                    <button onClick={()=>deactivateUser(user.user._id)} className='btn bg-warning'>Deactivate-User</button>
                                    <button onClick={()=>UserAccountdel(user.user._id)} className='btn bg-danger'>Delete-User</button>
                                
                                    </div>
                                    

                                }
                                
                           {
                            message?<p className='text-success' >{message}</p>:<p>{message}</p>

                           }
                        </div>
                    </div>
                </div>
            </div>
    </div>
  )
}

export default SingleUser