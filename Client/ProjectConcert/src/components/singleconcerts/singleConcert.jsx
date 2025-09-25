import React, { useState } from 'react'
import axios from 'axios'
import { useLoaderData, useNavigate } from 'react-router-dom'

export async function loader({ params }) {
  const res = await axios.get(
    `http://localhost:3000/v1/user/concert/${params.id}`,
    { withCredentials: true }
  )
  const concert = res.data.concert
  console.log(concert)
  return concert
}

function SingleConcert() {



const navigate = useNavigate()

  const concert = useLoaderData()
  const [ticketCount, setTicketCount] = useState(1)
  const [message,setMessage] = useState('')
  const [error, setError] = useState("")

  // Always calculate price dynamically based on ticketCount
  const ticketPrice = concert.ticketPrice * ticketCount

  const handleSubmit = async (id,ticketCount)=>{
    try {
      setMessage("Initiating Booking...")
      const res = await axios.post(`http://localhost:3000/v1/ticket/bookTickets/${id}`,{ticketCount},{withCredentials:true})
      console.log("TICKET-->",res.data.ticket)
      
      setTimeout(()=>{
        setMessage(res.data.message)
      },4000)
      
      setTimeout(()=>{
        navigate(`/concertTicket/download-Booked-Ticket/${res.data.ticket._id}`)
      },8000)
      
    } catch (error) {
      setMessage(error.response.data.message)
    }
  }


  const handleDecrement = () => {
    if (ticketCount > 1) {
      setTicketCount(ticketCount - 1)
      setError("") 
    }
  }

  const handleIncrement = () => {
    if (ticketCount < 3) {
      setTicketCount(ticketCount + 1)
      setError("") 
    } else {
      setError(" You can only book up to 3 tickets per concert.")
    }
  }

  return (
    <div id='singleconcert' style={{ height: '900px' }}>
      <div className="container p-5 overflow-hidden">
        <div className="row">
          <div style={{height:"fit-content"}} className="col-12 col-md-6 col-lg-6 d-flex justify-content-end ">
            <div  style={{ height: "600px", width: "400px", objectFit:"cover"}} className='bg-primary'>
              <img
                style={{ height: "100%", width: "100%", objectFit: "cover" }}
                src={concert.thumbnail|| 'https://baumgartnerlaw.com/wp-content/uploads/bb-plugin/cache/placeholder-landscape-portrait-4eea2dd1d1d9ff8f187f36b7e122959a-60d3e1bfe9c4c.jpg'}
                alt=""
              />
            </div>
          </div>
          <div className="col-12 col-md-6 col-lg-6">
            <div>
                <h1><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="m325-2-86-146-165-37 17-168-111-127L91-607 74-775l165-37 86-146 155 66 155-66 86 146 165 37-17 168 111 127-111 127 17 168-165 37L635-2 480-68 325-2Zm113-317 245-246-75-74-170 170-85-86-76 75 161 161Z"/></svg>{concert.concertName}</h1>
                <hr />
                <h4><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M480-480q33 0 56.5-23.5T560-560q0-33-23.5-56.5T480-640q-33 0-56.5 23.5T400-560q0 33 23.5 56.5T480-480Zm0 400Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Z"/></svg>Location: {concert.venue}</h4>
                <h4><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M549-120 280-400v-80h140q53 0 91.5-34.5T558-600H240v-80h306q-17-35-50.5-57.5T420-760H240v-80h480v80H590q14 17 25 37t17 43h88v80h-81q-8 85-70 142.5T420-400h-29l269 280H549Z"/></svg>Base Ticket Price: {concert.ticketPrice}</h4>
                <h4><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M320-400q-17 0-28.5-11.5T280-440q0-17 11.5-28.5T320-480q17 0 28.5 11.5T360-440q0 17-11.5 28.5T320-400Zm160 0q-17 0-28.5-11.5T440-440q0-17 11.5-28.5T480-480q17 0 28.5 11.5T520-440q0 17-11.5 28.5T480-400Zm160 0q-17 0-28.5-11.5T600-440q0-17 11.5-28.5T640-480q17 0 28.5 11.5T680-440q0 17-11.5 28.5T640-400ZM200-80q-33 0-56.5-23.5T120-160v-560q0-33 23.5-56.5T200-800h40v-80h80v80h320v-80h80v80h40q33 0 56.5 23.5T840-720v560q0 33-23.5 56.5T760-80H200Zm0-80h560v-400H200v400Z"/></svg>Date: {new Date(concert.date).toLocaleDateString("en-US")}</h4>
                <h4><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M480-280q17 0 28.5-11.5T520-320q0-17-11.5-28.5T480-360q-17 0-28.5 11.5T440-320q0 17 11.5 28.5T480-280Zm0-160q17 0 28.5-11.5T520-480q0-17-11.5-28.5T480-520q-17 0-28.5 11.5T440-480q0 17 11.5 28.5T480-440Zm0-160q17 0 28.5-11.5T520-640q0-17-11.5-28.5T480-680q-17 0-28.5 11.5T440-640q0 17 11.5 28.5T480-600Zm320 440H160q-33 0-56.5-23.5T80-240v-160q33 0 56.5-23.5T160-480q0-33-23.5-56.5T80-560v-160q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v160q-33 0-56.5 23.5T800-480q0 33 23.5 56.5T880-400v160q0 33-23.5 56.5T800-160Z"/></svg>Tickets Available: {concert.availableTickets}</h4>
                <h4><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M349-392v-176h77v176h-77Zm93 0v-136h76v136h-76Zm92 0v-96h77v96h-77ZM349 31l-78-262q-51-43-84-108.23-33-65.24-33-140.77 0-75.53 33-140.77Q220-686 271-729l78-262h262l78 262q51 43 84 108.23 33 65.24 33 140.77 0 75.53-33 140.77Q740-274 689-231L611 31H349Zm131.11-321q78.89 0 134.39-55.61 55.5-55.6 55.5-134.5 0-78.89-55.61-134.39-55.6-55.5-134.5-55.5-78.89 0-134.39 55.61-55.5 55.6-55.5 134.5 0 78.89 55.61 134.39 55.6 55.5 134.5 55.5Z"/></svg>Duration: {concert.duration} hr</h4>
                
                <h6>{concert.availableTickets <=10 && concert.availableTickets >0 ? <p className='text-danger'>Tickets are Running Low</p>:""}</h6>
                 <h6>{concert.availableTickets === 0 ? <p className='text-danger'>Booking Closed!</p>:""}</h6>
                <hr />
                {
                  concert.availableTickets === 0?(
                    <div className=''>
                    <button onClick={handleDecrement} className='btn text-white bg-primary disabled'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M194-412v-136h572v136H194Z"/></svg></button>
                    <button style={{width:"300px"}} className='btn btn-primary disabled'>Book  {ticketCount} Tickets</button>
                    <button onClick={handleIncrement} className='btn text-white bg-primary disabled'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M412-412H154v-136h258v-259h136v259h258v136H548v258H412v-258Z"/></svg></button>
                    <div className='mt-2'>
                    <button style={{width:"400px"}} onClick={()=> handleSubmit(concert._id,ticketCount)} className='btn text-white bg-success d-flex justify-content-center align-items-center disabled'>Book Now <svg xmlns="http://www.w3.org/2000/svg" height="19px" viewBox="0 -960 960 960" width="19px" fill="#ffffff"><path d="M544-74 252-389v-119h175q34 0 61-14t36-42H208v-136h313q-14-26-42-38t-59-12H208v-136h544v136H632q8 6 18 22t14 28h88v136h-87q-13 81-74 133.5T448-374h6L733-74H544Z"/></svg>{ticketPrice}</button>
                  </div>
                </div>
                  ):(
                    <div>
                    <button onClick={handleDecrement} className='btn text-white bg-primary'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M194-412v-136h572v136H194Z"/></svg></button>
                    <button style={{width:"300px"}} className='btn btn-primary'>Book  {ticketCount} Tickets</button>
                    <button onClick={handleIncrement} className='btn text-white bg-primary'><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M412-412H154v-136h258v-259h136v259h258v136H548v258H412v-258Z"/></svg></button>
                    <div className='mt-2'>
                    <button style={{width:"400px"}} onClick={()=> handleSubmit(concert._id,ticketCount)} className='btn text-white bg-success d-flex justify-content-center align-items-center'>Book Now <svg xmlns="http://www.w3.org/2000/svg" height="19px" viewBox="0 -960 960 960" width="19px" fill="#ffffff"><path d="M544-74 252-389v-119h175q34 0 61-14t36-42H208v-136h313q-14-26-42-38t-59-12H208v-136h544v136H632q8 6 18 22t14 28h88v136h-87q-13 81-74 133.5T448-374h6L733-74H544Z"/></svg>{ticketPrice}</button>
                </div>
                </div>
                  )
                }
                
                
                
                {error &&  (
                <p className="text-danger mt-2">{error}</p>
              
                )}
                {
                  message &&(
                      <p className="text-white mt-2">{message}</p>
                  )
                }
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SingleConcert
