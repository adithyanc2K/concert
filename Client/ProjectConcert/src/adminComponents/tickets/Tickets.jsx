import React, { useEffect, useState } from 'react'
import axios from 'axios'
import AdminTicketSkelitons from '../Skelitons/adminTicketSkelitons/AdminTicketSkelitons'
import { Link } from 'react-router-dom'
function Tickets() {
    useEffect(()=>{
        fetchTickets()
    },[])
    const [tickets ,setTickets] = useState('')
    const [message ,setMessage] = useState('')

    const fetchTickets = async()=>{
        try {
            const res = await axios.get('http://localhost:3000/v1/admin/getAllTickets',{withCredentials:true})
            console.log(res.data.tickets)
            setTickets(res.data.tickets)
        } catch (error) {
            setMessage(error.response.data.message);
        }
    }
  return (
    <div id='tickets' style={{height:"700px",backgroundColor:"black"}}>
        <div style={{height:"600px"}} className="container p-5 overflow-hidden ">
            <div className="row">
                {
                    tickets && tickets.length>0 ?(
                        tickets.map((ticket)=>(
                            
                            <div key={ticket._id} className='col-12 col-md-4 col-lg-3 border rounded p-3'>
                                <Link to={`/admin/tickets/singletickets/${ticket._id}`} className='text-decoration-none'>
                                    <h6> Number of Tickets: {ticket?.ticket}</h6>
                                    <p>Concert-Name: {ticket?.concert[0]?.concertName}</p>
                                    <p style={{fontSize:"14px"}}>User-Name:  {ticket?.user[0]?.username}</p>
                                </Link>
                            </div>
                           
                            
                        ))
                    ):(
                       
                       <AdminTicketSkelitons />
                    )
                }
            </div>
        </div>
    </div>
  )
}

export default Tickets