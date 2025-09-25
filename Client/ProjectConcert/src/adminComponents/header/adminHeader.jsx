import React from 'react'
import { NavLink } from 'react-router-dom'

function adminHeader() {
  return (
    
    <div style={{backgroundColor:"#000000"}} >
        <div className="container d-flex justify-content-between align-items-center p-5"> 
            <h1>AdminDashboard</h1>
            <div>
                <ul className='nav d-flex gap-5'>
                    <li className='nav-item '><NavLink style={{textDecoration:"none",color:"white"}} to={"/admin"}>Home</NavLink></li>
                    <li className='nav-item '><NavLink style={{textDecoration:"none",color:"white"}} to={"/admin/getAllUsers"}>Users</NavLink></li>
                    <li className='nav-item '><NavLink style={{textDecoration:"none",color:"white"}} to={"/admin/tickets"}>Tickets</NavLink></li>
                    <li className='nav-item '><NavLink style={{textDecoration:"none",color:"white"}} to={"/admin/createconcerts"}>Add-Concerts</NavLink></li>
                    <li className='nav-item '><NavLink style={{textDecoration:"none",color:"white"}} to={"/"}>User-Dashboard</NavLink></li>

                    
                </ul>
            </div>
        </div>
    </div>
   
  )
}

export default adminHeader