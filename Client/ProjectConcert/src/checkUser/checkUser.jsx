import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router-dom";
import { removeUser } from '../Redux/user.js'
function CheckUser({ children }) {
  const dispatch = useDispatch()
  const user = useSelector((state) => state.auth.user);
  const token = localStorage.getItem("token")
  console.log("CheckUser:", user,token);

  if (!user && !token) {
    dispatch(removeUser())
    return <Navigate to="/" replace />;
  }

  // allow only normal users
  if (user?.user?.role === "user" || user?.user?.role === "admin" ) {
    return children;
  }

  // fallback: block others (like admin) or redirect somewhere safe
  return <Navigate to="/" replace />;
}

export default CheckUser;
