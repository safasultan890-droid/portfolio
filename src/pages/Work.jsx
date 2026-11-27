import React from 'react'
import cafemenu from '../images/cafemenu.png'
import gym from '../images/gym.png'
import honda from '../images/honda.png'
import { FaArrowTrendUp } from "react-icons/fa6";




const Work = () => {
  return (
    <div className='rounded-lg md:px-10 py-12 bg-white shadow-lg  bg-gradient-to-br from-orange-100 overflow-hidden via-white-200 to-lavender-200 ml-2 ' id='work'>
      <h1 className=' text-6xl  justify-center  mb-10 bg-gradient-to-r from-orange-400 to-green-400 ml-2  bg-clip-text text-transparent italic font-serif  '>
              My Projects
      </h1>
      <div className='mb-6 text-3xl  cursor-pointer mt-2 text-gray-700 ml-30 mt-4 italic'>
 Project1:-  Cafe Menu Design
      </div>
      <div className='rounded-2xl shadow-lg cursor-pointer overflow-hidden  hover:scale-120 duration-100  w-110 h-45 border border-orange-300 ml-30 '> 
        <img src={cafemenu} alt="Cafe Menu" className='' />
      </div>

      <div className='mt-10 '>
      <div className='mb-6 text-3xl  mt-2 text-gray-700 ml-30  mt-4 italic  '>
 Project2:-  Gym Booking Website Design
      </div>
      <div className='rounded-2xl shadow-lg overflow-hidden  ml-30 cursor-pointer hover:scale-120 duration-100  w-110 h-50 border border-orange-200 '> 
        <img src={gym} alt="Gym" className='' />
         <div className=' mt-20  flex justify-center gap-8'>

          <div  className='bg-black text-white rounded-lg px-6 py-3 border border-orange-200 items-center hover:text-black hover:bg-white flex gap-2 cursor-pointer'>
      Live Demo 
           <FaArrowTrendUp />
          </div>
  
    <div className='px-mt-8 flex justify-center'>

          <div  className='bg-black text-white rounded-lg px-6 py-3 border border-orange-200 items-center hover:text-black hover:bg-white flex gap-2 cursor-pointer'>
      GithHub Code 
           <FaArrowTrendUp />
          </div>
    </div>
    </div>
      </div>

   <div className='mt-10  '>
     <div className='mb-6 text-3xl  mt-2 text-gray-700 ml-30 mt-4 italic'>
 Project3:- Honda car sale
      </div>
      <div className='rounded-2xl shadow-lg overflow-hidden  ml-30 hover:scale-120 duration-100  w-110 h-50 border border-orange-300  '> 
       
        <img src={honda} alt="honda" className='cursor-pointer '  />
      </div>

       
 {/* <div className=' mt-20  flex justify-center gap-8'>

          <div  className='bg-black text-white rounded-lg px-6 py-3 border border-orange-200 items-center hover:text-black hover:bg-white flex gap-2 cursor-pointer'>
      Live Demo 
           <FaArrowTrendUp />
          </div>
  
    <div className='px-mt-8 flex justify-center'>

          <div  className='bg-black text-white rounded-lg px-6 py-3 border border-orange-200 items-center hover:text-black hover:bg-white flex gap-2 cursor-pointer'>
      GithHub Code 
           <FaArrowTrendUp />
          </div>
    </div>
    </div> */}

   </div>
      </div>
      </div>
  )
}

export default Work