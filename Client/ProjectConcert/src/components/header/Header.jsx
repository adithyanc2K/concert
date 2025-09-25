import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { NavLink } from 'react-router-dom'
import { removeUser } from '../../Redux/user'
import axios from'axios'

function Header() {
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const user = useSelector((state)=>state.auth.user)
    const handleLogout = async ()=>{
    try {
        await axios.get('http://localhost:3000/v1/user/userlogout',{withCredentials:true})
        dispatch(removeUser())
        navigate('/user/login/form')
    } catch (error) {
        console.log("logout error")
    }
}
    return (
        <div>
            <div id='header' className="container-fluid p-5 fixed-top  bg-black">
                <div className="row">
                    <div className="col-12 col-lg-12 d-flex justify-content-between align-items-center">
                        <div className="d-flex">
                    <h2 id='h1' style={{color:"#0691AE"}}>Beat</h2><h2 className='text-white'>Rush</h2>
                </div>
                <div className='d-none d-lg-flex'>
                   <ul className='nav d-flex gap-5'>
  {user?(
    <>
    
      <li className='nav-item text-decoration-none'>
        <NavLink
          style={{ textDecoration: "none" }}
          to={"/"}
          className={({ isActive }) =>
            isActive ? "text-primary p-2" : "text-white"
          }
        >
          Home
        </NavLink>
      </li>
      <li className='nav-item'>
        <NavLink
          style={{ textDecoration: "none" }}
          to={"/concerts"}
          className={({ isActive }) =>
            isActive ? "text-primary" : "text-white"
          }
        >
          Concerts
        </NavLink>
      </li>
      <li className='nav-item'>
        <NavLink
          style={{ textDecoration: "none" }}
          to={"/about"}
          className={({ isActive }) =>
            isActive ? "text-primary" : "text-white"
          }
        >
          About
        </NavLink>
      </li>
      <li className='nav-item'>
        <NavLink
          to={"/contact"}
          style={{ textDecoration: "none" }}
          className={({ isActive }) =>
            isActive ? "text-primary" : "text-white"
          }
        >
          Contact
        </NavLink>
      </li>
      {
        user?.user?.role === 'admin'?(
           <li className='nav-item'>
        <NavLink
          to={"/admin"}
          style={{ textDecoration: "none" }}
          className={({ isActive }) =>
            isActive ? "text-primary" : "text-white"
          }
        >
          Admin-Dashboard
        </NavLink>
      </li>
        ):(<p></p>)
      }
    </>
   
    
  ) : (
    <>
      <li className='nav-item text-decoration-none'>
        <NavLink
          style={{ textDecoration: "none" }}
          to={"/"}
          className={({ isActive }) =>
            isActive ? "text-primary p-2" : "text-white"
          }
        >
          Home
        </NavLink>
      </li>
      <li className='nav-item'>
        <NavLink
          style={{ textDecoration: "none" }}
          to={"/about"}
          className={({ isActive }) =>
            isActive ? "text-primary" : "text-white"
          }
        >
          About
        </NavLink>
      </li>
      <li className='nav-item'>
        <NavLink
          to={"/contact"}
          style={{ textDecoration: "none" }}
          className={({ isActive }) =>
            isActive ? "text-primary" : "text-white"
          }
        >
          Contact
        </NavLink>
      </li>
     
    </>
  )}
   
</ul>

                </div>











                {
                    user?(
                        <div class="dropdown">
                            <div className="dropdown-toggle bg-success" style={{width:"50px",borderRadius:"100%",height:"50px",overflow:"hidden"}} type="button" data-bs-toggle="dropdown" aria-expanded="false">
                                
                                    <img style={{height:"100%",width:"100%",objectFit:"cover"}} src={user?.user?.profilepic} alt="" />
                                
                                    
                                   
                        </div>
                        <ul class="dropdown-menu bg-dark text-black ">
                            <li><Link className='text-decoration-none  text-white p-3' to={`/user/profile/${user.user._id}`}>Profile</Link></li>
                            <li></li>
                            <li><button className='btn  bg-warning text-white w-100' onClick={handleLogout}>Logout</button></li>
                        </ul>
                        </div>
                    ):(
                        <div className='d-flex gap-2 d-none d-lg-flex'>
                            <Link to={"/user/login/form"}><button className='btn text-white'>Login</button></Link>
                            <Link style={{textDecoration:"none",color:"white"}} to={"/user/signup/Form"}><button style={{backgroundColor:"#0691AE"}} className='btn '>Signup</button></Link>
                        </div>
                    )
                }
                
                
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Header