import React from 'react'
import logo from '../assets/react.svg'
import { CiSearch } from "react-icons/ci";
import { FaOpencart } from "react-icons/fa";
import { NavLink } from "react-router";


const Nav = () => {
  return (
    <>
      <nav className='container font-mono '>
        <div className='flex justify-between items-center py-4 pe-10 bg-yellow-300 '>
          <NavLink to="/" end>
            <img className='h-[50px] w-[70px]' src="https://cdn.pixabay.com/photo/2015/04/23/17/41/javascript-736400_1280.png" alt="JS" />
          </NavLink>
          <ul className='flex justify-between gap-4 text-lg font-bold'>
            <li className='hover:text-violet-700 '>
              <NavLink to="/" end>
                Home
              </NavLink>
            </li>
            <li className='hover:text-violet-700'>
              <NavLink to="/Foods" end> Foods </NavLink>
           </li>
            <li className='hover:text-violet-700'> 
               <NavLink to="/Products" end> Products </NavLink>
            </li>
            <li className='hover:text-violet-700'>About</li>
            <li className='hover:text-violet-700'>Blog</li>
          </ul>
          <div className='flex gap-5 font-bold'>
            <CiSearch className='text-3xl' />
            <FaOpencart className='text-3xl' />
          </div>
        </div>
      </nav>
    </>
  )
}

export default Nav
