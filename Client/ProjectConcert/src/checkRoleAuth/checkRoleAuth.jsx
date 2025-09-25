import { useDispatch, useSelector } from "react-redux"
import { Navigate } from "react-router-dom"
import { removeUser } from '../Redux/user'
function CheckAuth({children}){
const dispatch = useDispatch()
const user = useSelector((state)=> state.auth.user)
const token = localStorage.getItem('token')
 console.log(user.user.role,user.user.username)
if(!user && !token){
  dispatch(removeUser())
  return <Navigate to="/" replace />
}

if(user.user.role !== 'admin'){
   return <Navigate to="/" replace />
 
}
return children;


}
export default CheckAuth