import React from 'react'
import axios from 'axios'

import { Link, useLoaderData } from 'react-router-dom'

export async function loader({params}){
    const res = await axios.get(`http://localhost:3000/v1/user/singleUser/${params.userId}`,{withCredentials:true})
    return {data :res.data}
}
function Profile() {
    const {data} = useLoaderData()
    console.log("----->",data.user)
  return (
    <div style={{height:"fit-content"}}>
        <div id='profile' className="container p-4">
          <hr />
            <div className="row">
                        <div className="col-12 col-lg-6  d-flex justify-content-center align-items-center">
                            <div className='p-3 '>
                                <img style={{height:"300px", width:"300px",objectFit:"cover",borderRadius:"100%"}} src={data.user.profilepic} alt="" />
                            </div>
                        </div>
                        <div className="col-12 col-lg-6 d-flex justify-content-center align-items-center ">
                            <div className='p-3'>
                                <h1>{data.user.username}</h1>
                                <h5>{data.user.email}</h5>
                                <div>
                                  <Link className='text-decoration-none' to={`/user/profile/settings/${data.user._id}`}><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#e3e3e3"><path d="m370-80-16-128q-13-5-24.5-12T307-235l-119 50L78-375l103-78q-1-7-1-13.5v-27q0-6.5 1-13.5L78-585l110-190 119 50q11-8 23-15t24-12l16-128h220l16 128q13 5 24.5 12t22.5 15l119-50 110 190-103 78q1 7 1 13.5v27q0 6.5-2 13.5l103 78-110 190-118-50q-11 8-23 15t-24 12L590-80H370Zm112-260q58 0 99-41t41-99q0-58-41-99t-99-41q-59 0-99.5 41T342-480q0 58 40.5 99t99.5 41Z"/></svg><span>Settings</span></Link>
                                </div>

                            </div>
                        </div>
            </div>
            <hr />
            <div className="row p-3">
              <h1 className='p-4'>My Bookings</h1>
                {
  data.user.tickets && data.user.tickets.length > 0 ? (
    data.user.tickets.map((ticket) => (
      <div style={{height:"fit-content"}} key={ticket._id} className="col-12 col-md-6 col-lg-4">
        {ticket.concert && ticket.concert.length>0 ? (
            <article style={{height:"400px"}} className='p-2 border rounded'>
                <img style={{width:"100%",height:"50%",objectFit:"cover"}} src={ticket.concert[0]?.thumbnail} alt="" />
                <div className='p-3 d-flex flex-column'>
                        <h3 className=''>{ticket.concert[0]?.concertName}</h3>
                <span><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M479.91-466q39.09 0 66.59-27.41t27.5-66.5q0-39.09-27.41-66.59t-66.5-27.5q-39.09 0-66.59 27.41t-27.5 66.5q0 39.09 27.41 66.59t66.5 27.5ZM480-33Q295-185 204.5-307.5T114-557q0-163.72 109.25-266.86Q332.51-927 480-927t256.75 103.14Q846-720.72 846-557q0 127-90.5 249.5T480-33Z"/></svg> Location:  {ticket.concert[0]?.venue}</span><br />
                <span><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="M480.49-390q-20.91 0-35.7-14.59Q430-419.18 430-439.79q0-20.61 14.79-35.41 14.79-14.8 35.7-14.8 20.91 0 35.21 14.59t14.3 35.2q0 20.61-14.3 35.41-14.3 14.8-35.21 14.8Zm-160.28 0q-20.61 0-35.41-14.59-14.8-14.59-14.8-35.2 0-20.61 14.59-35.41 14.59-14.8 35.2-14.8 20.61 0 35.41 14.59 14.8 14.59 14.8 35.2 0 20.61-14.59 35.41-14.59 14.8-35.2 14.8Zm319.3 0Q620-390 605-404.59q-15-14.59-15-35.2 0-20.61 15-35.41 15-14.8 35.01-14.8 20.01 0 35 14.59Q690-460.82 690-440.21q0 20.61-14.79 35.41-14.79 14.8-35.7 14.8ZM480.49-230q-20.91 0-35.7-15Q430-260 430-280.01q0-20.01 14.79-35Q459.58-330 480.49-330q20.91 0 35.21 14.79t14.3 35.7Q530-260 515.7-245q-14.3 15-35.21 15Zm-160.28 0q-20.61 0-35.41-15-14.8-15-14.8-35.01 0-20.01 14.59-35Q299.18-330 319.79-330q20.61 0 35.41 14.79 14.8 14.79 14.8 35.7Q370-260 355.41-245q-14.59 15-35.2 15Zm319.3 0Q620-230 605-245q-15-15-15-35.01 0-20.01 15-35Q620-330 640.01-330q20.01 0 35 14.79Q690-300.42 690-279.51 690-260 675.21-245q-14.79 15-35.7 15ZM210-34q-57.12 0-96.56-40.14Q74-114.28 74-170v-541q0-57.13 39.44-96.56Q152.88-847 210-847h15v-79h113v79h284v-79h113v79h15q57.13 0 96.56 39.44Q886-768.13 886-711v541q0 55.72-39.44 95.86Q807.13-34 750-34H210Zm0-136h540v-398H210v398Z"/></svg> Date:{new Date(ticket.concert[0]?.date).toLocaleDateString()}</span><br />
                <span><svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#ffffff"><path d="m568-272 95-97-115-116v-171H412v228l156 156ZM412-716h136v-136H412v136Zm304 304h136v-136H716v136ZM412-108h136v-136H412v136ZM108-412h136v-136H108v136ZM480-34q-92.64 0-174.47-34.6-81.82-34.61-142.07-94.86T68.6-305.53Q34-387.36 34-480q0-92.9 34.66-174.45 34.67-81.55 95.18-141.94 60.51-60.39 142.07-95Q387.48-926 480-926q92.89 0 174.48 34.59 81.59 34.6 141.96 94.97 60.37 60.37 94.97 141.99Q926-572.83 926-479.92q0 92.92-34.61 174.25-34.61 81.32-95 141.83Q736-103.33 654.45-68.66 572.9-34 480-34Z"/></svg> Duration: {ticket.concert[0]?.duration}hr</span><br />
                
                </div>
                
            </article>
           
        ) : (
          <p></p>
        )}
      </div>
    ))
  ) : (
    <p>No tickets booked yet.</p>
  )
}


            </div>
        
        </div>
        <hr />
    </div>
    
  )
}

export default Profile