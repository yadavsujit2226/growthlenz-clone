import React from 'react';
import { IoIosArrowRoundForward } from "react-icons/io";

import "./css/navbar.css";
import { NavLink } from 'react-router-dom';
export const Navbar = () => {
  return (
    <div className='nav-bar'>
         <img src="/GrowthLenz-logo.jpg" alt="" />
         <ul>
            <li><NavLink to="/">Home</NavLink></li>
            <li>Consulting</li>
            <li>Industrial TX</li>
            <li>Biz Enablement</li>
            <li>Digital Sync360°</li>
            <li>Case Studies</li>
            <li>Company</li>
         </ul>
         <button>contect <IoIosArrowRoundForward/></button>
    </div>
  )
}
