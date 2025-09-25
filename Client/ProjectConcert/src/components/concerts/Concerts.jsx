import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { useDispatch, useSelector } from 'react-redux'

import ConcertSketiton from '../Skelitons/concertSkelitons/ConcertSketiton'
import { Link } from 'react-router-dom'
import { setFilterValue } from '../../Redux/concert'
function Concerts() {
const [concert ,setconcert] = useState([])
const [message,setMessage] = useState('')
const dispatch = useDispatch()
const [sortvalue ,setSort] = useState('default')
const FilterValue = useSelector((state)=> state.filterValue.sortvalue)
  useEffect(()=>{
    
    if(FilterValue === 'default'){
       fetch()
    }else if(FilterValue === 'date'){
      getconcertbydate()
    }else{
      getconcertbyprice()
    }
    
    
  },[FilterValue])
  const fetch = async()=>{
    try {
              const res = await axios.get('http://localhost:3000/v1/user/getConcerts',{withCredentials:true})
              setMessage(res.data.message)
              setconcert(res.data.concerts)
              } catch (error) {
                  setMessage(error?.response?.message)
          }
  }
  const getconcertbydate = async ()=>{
    try {
      const res = await axios.get('http://localhost:3000/v1/user/getsortedbydate',{withCredentials:true})
          setMessage(res.data.message)
          return setconcert(res.data.concerts)
    } catch (error) {
      setMessage(error.response.data.message)
    }
  }
  const getconcertbyprice = async ()=>{
    try {
        const res = await axios.get('http://localhost:3000/v1/user/getsortedbyprice',{withCredentials:true})
        setMessage(res.data.message)
        return setconcert(res.data.concerts)
    } catch (error) {
      setMessage(error.response.data.message)
    }
  }

console.log("FILETR VALUE",FilterValue)
 
  const handleChange = async (event)=>{
      try {
        console.log("Working----->")
       let baseValue = event.target.value
        dispatch(setFilterValue(baseValue))
        setSort(baseValue)
      } catch (error) {
        setMessage(error?.response?.message)
      }
  }
  return (
    <div>
        <div style={{height:"fit-content"}} id='concerts' className="container p-5">
               {/* select */}
               
               <div className="container bg-dark d-flex justify-content-between align-items-center rounded m-2 p-3"  >
                    {message?(<h4>{message}</h4>):(<h6>Loading....</h6>)}
                   <select value={sortvalue}  onChange={handleChange} className="form-select w-24" style={{width:"200px"}} aria-label="Default select example">
                      <option  value='default' className='text-dark'>Select Concert by </option>
                      <option  value='default' className='text-dark'>Concerts </option>
                      <option className='text-dark' value="date">Date</option>
                      <option className='text-dark' value="price">Price</option>
                  </select>
               </div>
               
 {/* select */}
            <div className="row">
         
              {
                concert && concert.length>0?(
                    concert.map((c)=>(
                      <div   key={c._id} className="col-12 col-md-4 col-lg-3  p-3">
                      <Link className='text-decoration-none' to={`/concert/${c._id}`}>
                         <div style={{borderRadius:"10px"}} className='overflow-hidden'>
                            <img id='concertimg' style={{width:"100%",height:"400px",objectFit:"cover",borderRadius:"10px"}} src={c.thumbnail|| 'https://baumgartnerlaw.com/wp-content/uploads/bb-plugin/cache/placeholder-landscape-portrait-4eea2dd1d1d9ff8f187f36b7e122959a-60d3e1bfe9c4c.jpg'} alt="" />
                         </div>
                          
                          <h5 className=''>{c.concertName}</h5>
                          <span>{c.availableTickets<=10 && c.availableTickets>0? <p className='text-danger'>Selling out fast! Only {c.availableTickets} tickets left.</p>:""}</span>
                          <span>{c.availableTickets<=20 && c.availableTickets >10 ? <p className='text-warning'>Almost gone! Only {c.availableTickets} tickets left.</p>:""}</span>
                          <span>{c.availableTickets === 0 ? <p className='text-danger'>Booking Closed!</p>:""}</span>
                           </Link>
                      </div>
                      
                     
                     
                    ))
                ):(
                      <ConcertSketiton />
                )
              }
                
            </div>
        </div>
    </div>
  )
}

export default Concerts