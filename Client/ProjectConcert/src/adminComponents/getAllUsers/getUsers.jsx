import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import UserSkelitons from '../Skelitons/adminusersSkelitons/userSkelitons'
import Active from '../userStatus/Active'
import Inactive from '../userStatus/Inactive'
function getUsers() {
    const [Users,setUsers] = useState('')
    const [message,setMessage] = useState('')
   

    const fetch = async ()=>{
         try {
            const res = await axios.get("http://localhost:3000/v1/admin/getAllUsers",{withCredentials:true})
            console.log("DATA--->",res.data.user)
            setUsers(res.data.user)
        } catch (error) {
            setMessage(error.message)
        }
    }
     useEffect(()=>{
       fetch()
    },[])


  return (
    <div style={{backgroundColor:"#000000",height:"700px"}}>
        <div className="container p-5">
            <div className="row ">
                {
                    Users && Users.length>0?(
                        Users.map((user)=>(
                            <div key={user._id} className="col-12 col-md-4 col-lg-3">
                                <Link to={`
                                    `} className='text-decoration-none'>
                                <div style={{width:"fit-content"}} className='d-flex justify-content-betwen align-items-center bg-dark m-2 px-3 py-3 gap-3 rounded'>
                                    <div style={{height:"70px" ,width:"70px",borderRadius:"100%",overflow:"hidden",border:"5px solid white"}} className="profilepic">
                                        <img className='image-fluid' style={{width:"100%",height:"100%",objectFit:"cover"}} src={user.profilepic} alt="" />
                                    </div>
                                    <div style={{width:"160px"}}>
                                        <h6>{user.username}</h6>
                                        <hr />   
                                        <p>Status: {user.isActive == true? <Active />:<Inactive />}</p>
                                    </div>
                                    
                                    
                                </div>
                                </Link>
                            </div>
                        ))
                    ):(
                         <UserSkelitons />
                    )
                }
            </div>
        </div>
    </div>
  )
}

export default getUsers