import React from 'react'
import { Link } from 'react-router-dom'

function sectionFourth() {
  return (
    <div>
        <div className="container">
            <div className="row">
                <div className="col-12 col-lg-12 d-flex flex-column justify-content-center align-items-center p-5">
                    <h1>Book Your Show</h1>
                    <Link to={'/user/signup/Form'}><button className='btn' style={{backgroundColor:"#0691AE"}}>Start Booking</button></Link>
                </div>
                <hr />
            </div>
        </div>
    </div>
  )
}

export default sectionFourth
