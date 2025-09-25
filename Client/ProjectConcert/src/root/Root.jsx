import React from 'react'
import Header from '../components/header/Header'
import Footer from '../components/footer/Footer'
import { Outlet } from 'react-router-dom'
function root() {
    return (
        <div id='body'>
            <Header />
                <Outlet />
            <Footer />
        </div>
    )
}

export default root