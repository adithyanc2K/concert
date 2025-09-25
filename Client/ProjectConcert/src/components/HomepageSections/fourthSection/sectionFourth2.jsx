import React from 'react'
import Ticket from '../../../images/ticket.jpg'

function sectionFourth2() {
  return (
    <div>
        <div 
  style={{ height: "400px" }} 
  className="container d-none d-md-none d-lg-flex justify-content-center align-items-center  p-5"
>
  <div className="row w-100">
    <div style={{height:"400px"}} className="col-12 p-2 p-md-3 p-lg-5  w-100  d-flex justify-content-center">
      <img 
        className="img-fluid" 
        src={Ticket} 
        alt="Ticket" 
      />
    </div>
  </div>
</div>

    </div>
  )
}

export default sectionFourth2