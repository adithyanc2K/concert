import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useLoaderData, useNavigate } from 'react-router-dom'
export async function loader({params}){
    const res = await axios.get(`http://localhost:3000/v1/admin/getSingleTicket/${params.id}`,{withCredentials:true})
    console.log("res---->",res.data.singleTicket)
    return {ticket:res.data.singleTicket}
}
function SingleTicket() {
    const {ticket} = useLoaderData()
    const [message,setMessage] = useState('')
    const navigate = useNavigate()
    const handleClick = async (id)=>{
        try {
            
           const res =  await axios.delete(`http://localhost:3000/v1/admin/deleteTicket/${id}`,{withCredentials:true})
            setMessage(res.data.message)
            setTimeout(()=>{
                navigate('/admin/tickets')
            },3000)
        } catch (error) {
            setMessage(error.response.data.message)
        }
    }
  return (
    <div style={{height:"700px",backgroundColor:"black"}}>
        <div className="container ">
            <div className="row">
                <div className="col-12 col-md-12 col-lg-12  d-flex justify-content-center align-items-center p-5 border">
                    <div>
                         <h4>Number Of Tickets Booked {ticket.ticket}</h4>
                    </div>
                </div>
            </div>
            
            <div class="row">
                {
                    ticket && ticket.concert.length>0?(
                        ticket.concert.map((concert)=>(
                            <div key={concert._id} className="col col-lg-6  p-5 d-flex justify-content-center align-items-center border">
                                <div>
                                    <h2>Concert-Name: {concert.concertName}</h2>
                                    <h2>Ticket-Price: {concert.ticketPrice}</h2>
                                </div>
                            </div>
                        ))
                    ):(
                        <div  className="col col-lg-6  p-5 d-flex justify-content-center align-items-center border">
                                <div>
                                    <p>concert details not Available</p>
                                </div>
                            </div>
                    
                )
                }
                {
                    ticket && ticket.user.length>0?(
                        ticket.user.map((user)=>(
                            <div key={user._id} className="col col-lg-6  p-5 d-flex justify-content-center align-items-center border">
                                <div>
                                    <h2>User-Name: {user.username}</h2>
                                    <h2>User-Email: {user.email}</h2>
                                </div>
                            </div>
                        ))
                    ):(
                         <div  className="col col-lg-6  p-5 d-flex justify-content-center align-items-center border">
                                <div>
                                    <p>user details not Available</p>
                                </div>
                            </div>
                    )
                }
                    <div  className="col col-lg-12  p-5 d-flex justify-content-center align-items-center border">
                                <div>
                                    <button onClick={()=> handleClick(ticket._id)} className='btn btn-danger btn-lg'>Delete</button>
                                </div>
                    </div>
            </div>
            {
                message?(<p>{message}</p>):(<p></p>)
            }
            
        </div>
    </div>
  )
}

export default SingleTicket