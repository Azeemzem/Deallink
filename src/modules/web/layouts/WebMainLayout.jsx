import React from 'react'
import { Outlet } from 'react-router-dom'
import Header from '../components/Header'
import Footer from '../components/Footer'
import ContactSupport from '../components/home/ContactSupport'

const WebMainLayout = () => {
    return (
        <>
            <Header />
            <main>
                <Outlet />
            </main>
            <ContactSupport />
            <Footer />
        </>
    )
}

export default WebMainLayout