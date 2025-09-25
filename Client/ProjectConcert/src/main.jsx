import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Provider } from 'react-redux';
import {store} from './Redux/store'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import './index.css'
import Root from './root/root';
import Home from './components/homepage/Home';
import About from './components/about/About';
import Contact from './components/contact/Contact';
import SignupForm from './components/signup/signupForm';
import LoginForm from './components/login/loginForm';
import Concerts from './components/concerts/Concerts';
import SingleConcerts,{loader as SingleLoader} from './components/singleconcerts/singleConcert';
import Profile,{loader as profileLoader} from './components/profile/Profile';
import Setting from './components/settings/Setting.jsx';
import ChangePassword from './components/settings/ChangePassword.jsx';
import DeactivateAccount from './components/settings/DeactivateAccount.jsx';
import CheckUser from './checkUser/checkUser.jsx';
import DownloadTicket from './components/downloadTicket/DownloadTicket.jsx';

// admin routes
import AdminRoot from './adminComponents/adminRoot/adminRoot';
import AdminHome from './adminComponents/adminHomepage/adminHome';
import CreateConcerts  from './adminComponents/createConcerts/createConcerts';
import SingleConcert, {loader as singleLoader} from './adminComponents/singleConcert/singleConcert';
import EditConcert,{loader as editLoader} from './adminComponents/editConcert/editConcert';
import GetUsers from './adminComponents/getAllUsers/getUsers';
import Tickets from './adminComponents/tickets/Tickets';
import SingleTicket, {loader as sticketLoader} from './adminComponents/singleTicket/SingleTicket';
import CheckRoleAuth from './checkRoleAuth/checkRoleAuth.jsx';
import ErrorPage from './errorpage.jsx';
import SingleUser, {loader as singleuserLoader} from './adminComponents/singleUser/SingleUser.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    element:<Root />,
    errorElement:<ErrorPage />,
   
    children:[
      {
      path:"/",
      element:<Home />
    },{
      path:"/about",
      element:<About />
    },{
      path:"/contact",
      element:<Contact />
    },
    {
      path:"/user/signup/Form",
      element:<SignupForm />
    },
    {
      path:"/user/login/form",
      element:<LoginForm />
    },
    {
      path:"/concerts",
      element:
      (
        <CheckUser>
          <Concerts />
        </CheckUser>
      )
    },
    {
      path:"/concert/:id",
      element:(
        <CheckUser>
          <SingleConcerts />
        </CheckUser>
      )
      ,
      loader:SingleLoader
    },
    {
      path:"/user/profile/:userId",
      element:(
        <CheckUser>
          <Profile />
        </CheckUser>
      ),
      loader:profileLoader
    },{
      path:"/user/profile/settings/:userId",
      element:(
        <CheckUser>
          <Setting />
        </CheckUser>
      )
      
    },
    {
      path:"/user/profile/settings/changepassword/:userId",
      element:(
        <CheckUser>
          <ChangePassword />
        </CheckUser>
      )
    },
    {
      path:"/user/profile/settings/deactivate-account/:userId",
      element:(
        <CheckUser>
          <DeactivateAccount />
        </CheckUser>
      )

    },
    {
      path:"concertTicket/download-Booked-Ticket/:id",
      element: <DownloadTicket />
    }
  ]
  },{
    path:"/admin",
    element:(
      <CheckRoleAuth>
        <AdminRoot />
      </CheckRoleAuth>
    ),
    errorElement:<ErrorPage />,
    children:[
      {
        
        path:"/admin",
        element:<AdminHome />
      },
      {
        path:"/admin/createconcerts",
        element:<CreateConcerts />
      },
      {
        path:"/admin/createconcerts/singleConcert/:id",
        element:<SingleConcert />,
        loader:singleLoader
      },
      {
        path:"/admin/createconcerts/singleConcert/editConcert/:id",
        element:<EditConcert />,
        loader:editLoader
      },
      {
        path:"/admin/getAllUsers",
        element:<GetUsers />
      },
      {
        path:"/admin/tickets",
        element:<Tickets />
      },
      {
        path:"/admin/tickets/singletickets/:id",
        element:<SingleTicket />,
        loader:sticketLoader
      },
      {
        path:"/admin/getAllUsers/singleuser/:id",
        element:<SingleUser />,
        loader:singleuserLoader
      }
    ]
    
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
)
