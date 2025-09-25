import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useLoaderData, useNavigate } from 'react-router-dom'


export async function loader({params}){
const res = await axios.get(`http://localhost:3000/v1/admin/singleConcert/${params.id}`,{withCredentials:true})

return res.data.concert
}

function editConcert() {
    const navigate = useNavigate()
    const data = useLoaderData()

    const[concertName,setConcertName] = useState('')
    const[venue,setVenue ] = useState('')
    const[ticketPrice,setTicketPrice] = useState('')
    const[availableTickets,setAvailableTickets] = useState('')
    const[date,setDate] = useState('')
    const[startTime,setStartTime] = useState('')
    const[endTime,setEndTime] = useState('')
    const [thumbnail,setThumbnail] = useState(null) 
    const [message,setMessage] = useState('')
   
    useEffect(()=>{
        if(data){
        setConcertName(data.concertName );
        setVenue(data.venue );
        setTicketPrice(data.ticketPrice );
        setAvailableTickets(data.availableTickets );
        setDate(data.date );
        setStartTime(data.starttime);
        setEndTime(data.endtime)
        setThumbnail(data.thumbnail)
        }
    },[data])
    const handleSubmit = async (e)=>{
        e.preventDefault()
            try {
                const formData = new FormData();
                    formData.append("concertName", concertName);
                    formData.append("venue", venue);
                    formData.append("ticketPrice", ticketPrice);
                    formData.append("availableTickets", availableTickets);
                    formData.append("date", date);
                    formData.append("starttime", startTime);
                    formData.append("endtime", endTime);
                    if (thumbnail) formData.append("thumbnail", thumbnail);

                    const res = await axios.put(`http://localhost:3000/v1/admin/editConcert/${data._id}`,formData,{withCredentials:true})
                    setMessage("Concert Edited Successfully")
                    setTimeout(() => {
                    navigate("/admin");
      }, 1500);
            } catch (error) {
                setMessage(error.response?.data?.message || error.message);
            }
    }
    if(!data) return <p>Loading.......</p>
  return (
    
    <div style={{height:"700px",backgroundColor:"#000000"}}>
        <div className="container">
            <div className="row">
                <div className="col-12">
                    <form encType="multipart/form-data" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Concert Name"
            className="form-control my-2"
            value={concertName}
            onChange={(e) => setConcertName(e.target.value)}
          />
          <input
            type="text"
            placeholder="Venue"
            className="form-control my-2"
            value={venue}
            onChange={(e) => setVenue(e.target.value)}
          />
          <input
            type="file"
            className="form-control my-2"
            onChange={(e) => setThumbnail(e.target.files[0])}
          />
          <input
            type="number"
            placeholder="Ticket Price"
            className="form-control my-2"
            value={ticketPrice}
            onChange={(e) => setTicketPrice(e.target.value)}
          />
          <input
            type="number"
            placeholder="Available Tickets"
            className="form-control my-2"
            value={availableTickets}
            onChange={(e) => setAvailableTickets(e.target.value)}
          />
          <input
            type="date"
            className="form-control my-2"
            value={date}
            onChange={(e) => setDate(e.target.value)}
          />
          <input
            type="text"
            placeholder="Start Time"
            className="form-control my-2"
            value={startTime}
            onChange={(e) => setStartTime(e.target.value)}
          />
          <input
            type="text"
            placeholder="End Time"
            className="form-control my-2"
            value={endTime}
            onChange={(e) => setEndTime(e.target.value)}
          />
          <input
            type="submit"
            className="btn btn-primary w-100 my-2"
            value="Update Concert"
          />
        </form>
          {message && <p className="text-success">{message}</p>}
                </div>
            </div>
        </div>
    </div>
  )
}

export default editConcert