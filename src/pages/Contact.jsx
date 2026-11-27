import { form } from 'framer-motion/client';
import React, { useState } from 'react'
import { FaMessage } from "react-icons/fa6";
import { FaEnvelope } from "react-icons/fa6";
import { FaPhone } from "react-icons/fa6";
import { FaLocationDot } from "react-icons/fa6";
import { FaCheck } from "react-icons/fa6";
import { FaPaperPlane } from "react-icons/fa6";

const Contact = () => {  
  
  return (
    <section id='contact' className='min-h-screen bg-white px-5 py-12 ml-5  border-l-2 border-orange-200 flex '>
      <div className='flex'>
        <div className='mb-10 max-w-4xl'>
         <h1 className='text-4xl font-bold text-gray-800 max-w-4xl ml-3 flex max-auto mb-2 gap-3'>
          <FaMessage  className='mt-[13px] text-xl text-orange-300'/>
          Contact Me
         </h1>
         <p className='mt-3 text-gray-500 bg-gradient-to-r from-orange-400 to-green-400 ml-2  bg-clip-text text-transparent italic font-serif text-xl font-bold'>
             Let's work together!
         </p>
         <p className='mt-5 text-gray-500'>
          Have a project in mind or need a website? I'd love 
          <br />
          to hear from you. Feel free to contact me, and let'
          <br />
          creat something amazing together.
         </p>
         <hr className='text-orange-100 mt-6 w-110' />
         <div className='mt-5'>
          <span className='font-bold text-gray-600 pr-9 flex gap-3'>
            <FaEnvelope className='text-orange-400 mt-[1px] text-xl '/>
           Email
          </span>
          <span className='text-gray-500 ml-8'>
            safasultan296@gmail.com
          </span>
          <br />
          <span className='font-bold text-gray-600 pr-9 flex gap-3 mt-7'>
            <FaPhone className='text-orange-400 mt-1'/>
             Phone
          </span>
          <span className='text-gray-500 ml-6'>
         +92 3260690805
          </span>
          <br />
          <span className='font-bold text-gray-600 pr-9 flex gap-3 mt-8'>
            <FaLocationDot className='text-orange-400 mt-1'/>
   Location
          </span>
          <span className=' text-gray-500 mt-1 ml-7 '>
            Lahore, Pakistan
          </span>
         </div>
          <hr className='text-orange-100 mt-6 w-110'/>
           <div className='text-xl font-bold mt-5 ml-2'>
          My Services
           </div>
          <span className='mt-1 text-gray-500 flex gap-3'>
            <FaCheck className='text-orange-400 mt-1'/>
            Responsive Website Design
          </span>
            
            <span className='text-gray-500 flex gap-3 mt-3'>
            <FaCheck className='text-orange-400 mt-1'/>
            Frontend Web Development
            </span>
            <span className='text-gray-500 flex gap-3 mt-3'>
            <FaCheck className='text-orange-400 mt-1'/>
            Modern UI Design
            </span>
        </div>
      </div>
      <br />
      
      <div className='grid grid-cols-1 flex md:grid-cols-2 gap-6 bg-orange-100 mr-8 ml-8 rounded-lg mt-4 h-140'>
        <form className='w-50 h-20 mr-5 ' >
        <div className='mt-9'>
         <label className='text-lg ml-5  font-bold text-gray-900'>
      Your Name
      <input type="text"placeholder='Enter your Name' value={form.name}
      
       className='ml-6 px-3 py-3 rounded-lg border border-orange-200 font-xs bg-white text-gray-500 text-sm  w-80 mt-2'/>
         </label>
        </div>
        <div className='mt-9' >
             <label className='text-lg ml-5  font-bold '>
      Your Email
      <input type="text" rows="5" placeholder='Enter your Email' value={form.name}
    
       className='ml-6 px-3 py-3 rounded-lg border border-orange-200 font-xs bg-white text-gray-500 text-sm  w-80 mt-2'/>
         </label>
        </div>
        <br />
        <div className='mt-9 rowS-5'>
            <label className='text-lg ml-5  font-bold '>
      Your Message
      <textarea name="message"  rows="5" placeholder='Write your message' value={FormData.message}
      
       className='border border-orange-200 ml-5 rounded-lg mt-2 text-sm mt-2 px-2 py-2 bg-white w-100'required>
        
        </textarea>
         </label>
         <button   type='submit' className=' bg-gradient-to-r from-orange-400 to-green-400 ml-2  bg-clip-text text-transparent italic font-serif bg-white bg-white mt-1 p-3 text-sm  border border-orange-200 rounded-lg hover:bg-white hover:text-pink-400 font-semibold flex items-center justify-center w-100 ml-10 mr-5 mt-5 gap-3'>
           Send Message
          <FaPaperPlane className='text-orange-300' />
         </button>
        </div>
        </form>

      </div>


    </section>
  )


}
export default Contact 