import { section } from 'framer-motion/client'
import React from 'react'
import { FaArrowTrendUp } from "react-icons/fa6";
import img from  "../images/hijab.jfif"


 

const Hero = () => {
  
  return (
  <section id='home' className='rounded-lg md:px-10 py-12 bg-white shadow-lg  bg-gradient-to-br from-orange-100 overflow-hidden via-white-200 to-lavender-200 ml-2  '>
    {/* <div className='mx-auto grid max-w-6xl items-center gap-10 md:flex-row md:justify-center border border-orange-300  float-right h-80 w-64 rounded-[48%] border-8 shadow-xl  '>
     <img src={img} alt="Safa" className='object-cover rounded-[48%] h-77 w-67'/>
    </div> */}

     
    <p className='mb-8 text-2xl  bg-gradient-to-r from-orange-400 to-green-400 ml-2 bg-clip-text text-transparent italic font-serif  font-bold '>
      Hello, I'm Safa Maryam
    </p>
  <h1 className='text-6xl md:text 1xl  text-gray-900  justify-center italic'>
  I  design & build
  <br />
       
        
  <span className='justify-center  mb-10 bg-gradient-to-r from-orange-400 to-green-400 ml-2  bg-clip-text text-transparent italic font-serif mb-20'>
  delightful  
    </span> 
    <br />
    web  experiences.
  </h1>
   
  <p className='text-gray-500 mt-3 text-xl antialiased '>
   I'm a possionate Frontend Developer learning to create modern, reponsive, and user-friendly websites . 
  <br />
  {/* <span className='hover:text-pink-400 text-gray-800'>

 .   React
  </span>
  <br />
  <span className='hover:text-pink-400 text-gray-800'>

 .   Java 
  </span>
  <br />
  <span className='hover:text-pink-400 text-gray-800'>
  .  Tilwind
  </span>
  <br />
   <span className='hover:text-pink-400 text-gray-800'>
  .  Css
  </span> */}
  </p>
    <div className=' mt-20  flex justify-center gap-8'>

          <a href="/work"  className='bg-black text-white rounded-lg px-6 py-3 border border-orange-200 items-center hover:text-black hover:bg-white flex gap-2'>
      View  My Work   
            <FaArrowTrendUp />
          </a>
  
    <div className='px-mt-8 flex justify-center'>

          <a href="/contact"  className='bg-black text-white  rounded-lg px-6 py-3 border border-orange-200 items-center hover:text-black hover:bg-white flex gap-2'>
      Contact Me 
            <FaArrowTrendUp />
          </a>
    </div>
    </div>






  </section>
  )
}
export default Hero