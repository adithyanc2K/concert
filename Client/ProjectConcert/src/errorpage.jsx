import { useRouteError } from "react-router-dom";
import Error from '../../ProjectConcert/src/images/error.gif'
import { Link } from "react-router-dom";
export default function ErrorPage() {
  const error = useRouteError();
  console.error(error);

  return (
    <div className="bg-dark d-flex flex-column justify-content-center align-items-center" style={{height:'100vh'}} id="error-page">
      <h1>Oops!</h1>
       <img style={{borderRadius:"90px 90px 80px 5px"}} src={Error} alt="" />
      <h1>404</h1>
      <h1>Not Found!</h1>
      <Link to={'/'}><button className="btn bg-success text-white">Back To Home</button></Link>
     
    </div>
  );
}
