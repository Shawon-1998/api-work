import React from 'react'
import Nav from './components/Nav'
import { Outlet } from "react-router";
import Footer from './components/Footer';

const RootLayout = () => {
  return (
    <>

      <Nav />
      <Outlet />
      <Footer />
    </>
  )
}

export default RootLayout
