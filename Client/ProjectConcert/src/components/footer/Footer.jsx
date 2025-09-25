import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <div>
            <div id='footer' className="container-fluid p-5 mt-5">
                <div className="row">
                    <div className="col-12 col-lg-4">
                        <div  className="d-flex justify-content-center align-items-center flex-wrap">
                            <h1  id="h1" className="me-2 fw-bold" style={{ color: "#0691AE" ,fontSize:"2rem"}}>Beat</h1>
                            <h1 style={{fontSize:"2rem"}} className="text-white fw-bold ">Rush</h1>
                        </div>
                    </div>
                    <div className="col-12 col-lg-4">
                        <div  className="d-flex justify-content-center align-items-center flex-wrap">
                            <p>&copy; {new Date().getFullYear()} BeatRush. All Rights Reserved.</p>
                        </div>
                    </div>
                    <div className="col-12 col-lg-4 d-flex justify-content-center align-items-center">
                        <div  className="d-flex flex-column justify-content-start  flex-wrap">
                            <span><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M160-160q-33 0-56.5-23.5T80-240v-480q0-33 23.5-56.5T160-800h640q33 0 56.5 23.5T880-720v480q0 33-23.5 56.5T800-160H160Zm320-280L160-640v400h640v-400L480-440Zm0-80 320-200H160l320 200ZM160-640v-80 480-400Z"/></svg>beatrush12@gmail.com</span>
                            <Link to={'/contact'} className='text-decoration-none'><span><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="M480-400q33 0 56.5-23.5T560-480q0-33-23.5-56.5T480-560q-33 0-56.5 23.5T400-480q0 33 23.5 56.5T480-400ZM320-240h320v-23q0-24-13-44t-36-30q-26-11-53.5-17t-57.5-6q-30 0-57.5 6T369-337q-23 10-36 30t-13 44v23ZM720-80H240q-33 0-56.5-23.5T160-160v-640q0-33 23.5-56.5T240-880h320l240 240v480q0 33-23.5 56.5T720-80Zm0-80v-446L526-800H240v640h480Zm-480 0v-640 640Z"/></svg>Contact Us</span></Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer