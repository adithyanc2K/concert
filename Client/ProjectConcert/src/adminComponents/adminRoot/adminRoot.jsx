import React from 'react'
import { Outlet } from 'react-router-dom'
import AdminHeader from '../header/adminHeader'
import AdminFooter from '../footer/adminFooter'

function adminRoot() {
  return (
    <div>
        <AdminHeader />
            <Outlet />
        <AdminFooter />
    </div>
  )
}

export default adminRoot