import React from 'react'
import { useState } from 'react'
import axios from 'axios'
import { useEffect } from 'react'
import AdminHomepageSkelitons from '../Skelitons/adminHomepageSkelitons/adminHomepageSkelitons'

function adminHome() {
  const [concerts,setConcerts] = useState([])
  const [tickets,setTickets] = useState([])
  const [users,setUsers] = useState([])
  const [userStatus,setUserStatus]= useState('')
  useEffect (()=>{
      const fetchData = async ()=>{
        try {
          const res =  await axios.get("http://localhost:3000/v1/admin/getAllConcerts",{withCredentials:true})
          const resp = await axios.get("http://localhost:3000/v1/admin/getAllUsers",{withCredentials:true})
          const respo =  await axios.get('http://localhost:3000/v1/admin/getAllTickets',{withCredentials:true})
          const respon =  await axios.get('http://localhost:3000/v1/admin/getActiveUsers',{withCredentials:true})
         console.log("ADMIN front---->",res.data.concerts)
            setConcerts(res.data.concerts)
            setUsers(resp.data.user)
            setTickets(respo.data.tickets)
            setUserStatus(respon.data)
        } catch (error) {
          
        }
      }
       
       fetchData()
},[])
  return (
    <div style={{backgroundColor:"#000000",height:"700px"}}>
        <div className="container">
          <div className="row">
            <div className="col-12  p-5 rounded">
                    <h1>Hello Admin, Welcome!</h1>
            </div>
          </div>

          <div className="row">
            {
              concerts && concerts.length >0 ?(
                <div className="col-12 col-md-6 p-3 col-lg-4 d-flex justify-content-center align-items-center border border-info">
                  <div className='d-flex flex-column justify-content-center align-items-center'>
                    <h3>Concerts Count</h3>
                 
                     <h4 className='text-info'>{concerts.length}</h4>
                  </div>
                    
                   
                </div>
              ):(
                <div className="col-12 col-md-6 p-3 col-lg-4 d-flex justify-content-center align-items-center border border-info ">
                  <div className='d-flex flex-column justify-content-center align-items-center'>
                    <h3>Concerts Count</h3><span>Loading...<div class="spinner-border spinner-border-sm text-info"></div></span>
                  </div>
                    
                   
                </div>
              )
            }
            {
              users && users.length>0?(
                 <div className="col-12 col-md-6 p-3 col-lg-4  d-flex justify-content-center align-items-center border border-warning">
                  <div className='d-flex flex-column justify-content-center align-items-center'>
                     <h3>Users Count</h3>
                    <h4 className='text-warning'>{users.length}</h4>
                  </div>
                   
                    
                </div>
              ):(
               <div className="col-12 col-md-6 p-3 col-lg-4  d-flex justify-content-center align-items-center border border-warning">
                  <div className='d-flex flex-column justify-content-center align-items-center'>
                     <h3>Users Count</h3>
                    <span>Loading...<div class="spinner-border spinner-border-sm text-warning"></div></span>
                  </div>
                   
                    
                </div>
              )
            }
             {
              tickets && tickets.length>0?(
                 <div className="col-12 col-md-6 p-3 col-lg-4  d-flex justify-content-center align-items-center border border-primary">
                  <div className='d-flex flex-column justify-content-center align-items-center'>
                     <h3>Tickets Count</h3>
                    <h4 className='text-primary'>{tickets.length}</h4>
                  </div>
                   
                    
                </div>
              ):(
                 <div className="col-12 col-md-6 p-3 col-lg-4  d-flex justify-content-center align-items-center border border-primary">
                  <div className='d-flex flex-column justify-content-center align-items-center'>
                     <h3>Tickets Count</h3>
                    <span>Loading...<div class="spinner-border spinner-border-sm text-primary"></div></span>
                  </div>
                   
                    
                </div>
              )
            }
          </div>
          <div className="row">
            {
              userStatus?(
                <div className="col-12 col-md-6 col-lg-6  p-3  border border-success">
                    <div className='d-flex flex-column justify-content-center align-items-center'>
                      <h3>Active-User-Count</h3>
                      <h4 className='text-success'>{userStatus?.activeUserCount}</h4>
                    </div>
                </div>
              ):(
                <div className="col-12 col-md-6 col-lg-6  p-3 border border-success">
                    <div className='d-flex flex-column justify-content-center align-items-center'>
                      <h3>Active-User-Count</h3>
                      <span>Loading...<div class="spinner-border spinner-border-sm text-success"></div></span>
                    </div>
                </div>
              )
            }
            {
              userStatus?(
                <div className="col-12 col-md-6 col-lg-6  p-3 border border-danger">
                    <div className='d-flex flex-column justify-content-center align-items-center '>
                      <h3>Inactive-User-Count</h3>
                      <h4 className='text-danger'>{userStatus?.inactiveUserCount}</h4>
                    </div>
                </div>
              ):(<div className="col-12 col-md-6 col-lg-6  p-3 border border-danger">
                    <div className='d-flex flex-column justify-content-center align-items-center'>
                      <h3>Inactive-User-Count</h3>
                      <span>Loading...<div class="spinner-border spinner-border-sm text-danger"></div></span>
                    </div>
                </div>)
            }
          </div>
        </div>
    </div>
  )
}

export default adminHome