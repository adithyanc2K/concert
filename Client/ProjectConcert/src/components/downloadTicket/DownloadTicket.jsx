import React, { useEffect, useRef, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import Ticket from "../../images/images.png";
import html2pdf from "html2pdf.js";

function adTicket() {
  const imgRef = useRef(null);
  const { id } = useParams();
  const [ticket, setTicket] = useState(null);

 
 const handlead = () => {
  const element = document.getElementById("ticketOnly");
  if (!element) return;

 const opt = {
  filename: "ticket.pdf",
  image: { type: "jpeg", quality: 4 },
  html2canvas: { scale: 2 },
  jsPDF: { unit: "px", format: [500, 900], orientation: "landscape" } 
};


  html2pdf().set(opt).from(element).save();
};
 
  const fetchTicket = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/v1/user/singleTicket/${id}`,
        { withCredentials: true }
      );
      console.log(res.data);
      setTicket(res.data.singleTicket);
    } catch (error) {
      console.error("Error fetching ticket:", error);
    }
  };

  useEffect(() => {
    fetchTicket();
  }, [id]);

  return (
    <div className="p-5" id="book" style={{ minHeight: "100vh" }}>
      {
        ticket?(
           <div style={{height:"fit-content",width:"800px",borderRadius:"40px"}} className="container p-5 bg-dark" id="ticketOnly"ref={imgRef}>
        <div className="row">
            <div className="col-6  p-2 border-end">
                <p>Concert-Name: {ticket.concert[0]?.concertName}</p>
                <p>Tickets-Booked: {ticket.ticket}</p>
                <p>Name: {ticket.user[0].username}</p>
                <p>Duration: {ticket.concert[0].duration}hr</p> 
            </div>
            <div className="col-6">

            </div>
        </div>
       </div>
        ):(<p>Loading....</p>)
      }
     <div className="container">
      <div className="row">
        <div className="col-12  d-flex flex-column justify-content-center align-items-center">
               <button className="btn btn-success mt-3" onClick={handlead}>
              ad as PDF
            </button>
        </div>
      </div>
     </div>

           
    </div>
      
    
  );
}

export default adTicket;

