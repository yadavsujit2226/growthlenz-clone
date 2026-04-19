import React from 'react';
import { Outlet } from 'react-router-dom';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { About } from '../../pages/About';

export const Layout = () => {
  return (
     <>
      <Navbar />
      <Outlet />
      <Footer />
      </>
  )
}
