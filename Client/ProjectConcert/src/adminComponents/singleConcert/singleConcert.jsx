import React from 'react'
import axios from 'axios'
import { Link, useNavigate } from 'react-router-dom'
import { useLoaderData } from 'react-router-dom'

export async function loader({params}){
    const res = await axios.get(`http://localhost:3000/v1/admin/singleConcert/${params.id}`,{withCredentials:true})
    console.log("Single--->",res.data)
    return { singleConcert:res.data }
}

function singleConcert() {
    const {singleConcert} = useLoaderData()
    const navigate = useNavigate()
    const handleDelete= async(id)=>{
  try {
    await axios.delete(`http://localhost:3000/v1/admin/deleteConcert/${id}`,{withCredentials:true})
    navigate("/admin/createconcerts")
  } catch (error) {
    console.log(error)
  }
  
}
  return (
    <div style={{height:"700px",backgroundColor:"#000000"}}>
        <div className="container">
            <div className="row">
                <div style={{height:"500px"}} className="col-12 col-lg-5">
                    <img className='image-fluid' style={{height:"100%",width:'100%',objectFit:"cover"}}  src={singleConcert?.concert?.thumbnail||'https://baumgartnerlaw.com/wp-content/uploads/bb-plugin/cache/placeholder-landscape-portrait-4eea2dd1d1d9ff8f187f36b7e122959a-60d3e1bfe9c4c.jpg'} alt="" />
                </div>
                <div id='card' className="col-12 col-lg-7   d-flex flex-column justify-content-center align-items-center">
                   <div className=''>
                    <h1>ConcertName:{singleConcert?.concert?.concertName}</h1>
                     <h3>Venue: {singleConcert?.concert?.venue}</h3>
                     <h3>TicketPrice: {singleConcert?.concert?.ticketPrice}</h3>
                     <h3>Available Tickets: {singleConcert?.concert?.availableTickets}</h3>
                     <h3>Date: {singleConcert?.concert?.date}</h3>
                     <h3>Duration: {singleConcert?.concert?.duration} hr</h3>
                     <div className='d-flex gap-4'>
                      <Link to={`/admin/createconcerts/singleConcert/editConcert/${singleConcert.concert._id}`}>
                      <button className='btn btn-dark w-100'>Edit</button>
                    </Link>
                          <button onClick={()=>handleDelete(singleConcert.concert._id)} className='btn btn-danger w-100'>Delete</button>
                     </div>
                   
                   </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default singleConcert