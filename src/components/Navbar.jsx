import { hover } from 'framer-motion'
import React from 'react'
import { NavLink } from 'react-router'

export const Navbar = () => {
     const linkStyle = ({ isActive }) => 
    isActive 
    ? "text-orange-200 font-bold border-b-2 border-orange-200 pb-1" 
    : "text-gray-700 hover:text-orange-300"
  return (
    <nav className='flex justify-between items-center px-10 md:px-12  py-4  border border-orange-100  shadow-lg sticky fixed z-50 top-0  bg-white backdrop-blur mx-auto  rounded-lg min-w-3xl'>

      <h1 className="font-serif font-bold text-gray-800 flex text-shadow-lg text-2xl">
   Safa  Maryam  
   
</h1>
     
     <div className='flex gap-7'>
 <NavLink to="/" className={linkStyle}>Home</NavLink>
        <NavLink to="/work" className={linkStyle}  >Work </NavLink>
      <NavLink to="/about" className={linkStyle}>About</NavLink>
      <NavLink to="/contact" className={linkStyle}>Contact</NavLink>
       
     </div>
    </nav>
  )
}
