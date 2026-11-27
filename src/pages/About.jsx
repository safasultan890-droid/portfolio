import React from 'react'

const About = () => {
  return (
    
      <div id='about' className='min-h-screen   bg-gradient-to-br from-orange-100 overflow-hidden via-white-200 to-lavender-200 px-5 py-10 rounded-lg border-l-4  border-orange-100 '>
      <div className='mx-auto max-w-4xl '>
         <h2 className='text-3xl mt-9  font-bold text-gray-500 text-gray-900  w-fit hover:underline decoration-orange-200 transition'>
☻About Me
    </h2>
    <p className=' text-gray-500 mt-3 max-w-1xl   font-normal text-base leading-8'>
  Hi! I'm Safa Maryam, an aspiring Web Developer who loves creating beautiful, responsive, and user-friendly websites. 
  I love learning new technologies and turning creative idea into reality through code. 
  <br />
  <p className='text-gray-500 mt-3 max-w-1xl leading-8 text-2lg '>
     I belive in continuous learning, crativity and hard work. i'm  always excited to learn something new and take on new challanges. 
  </p>
    </p>
<h2 className='text-3xl mt-9 font-bold text-gray-500 text-gray-900  w-fit hover:underline decoration-orange-400 transition flex gap-4 max-auto'>
  ☻Goal
</h2>
<span className='text-base  leading-8 mr-3 text-gray-500'>

My goal is to become a professional Web Developer and build websites that provide a great user experience.
</span>

<h2 className='text-3xl mt-9 font-bold text-gray-500 text-gray-900  w-fit hover:underline decoration-orange-200 transition flex gap-4 max-auto'>
☻My Focus
</h2>
<span className='leading-8 text-base mt-5 text-gray-500'>
 Creativity · Learning · Problem Solving · Web Development

</span>

{/* <h2 className='text-3xl mt-9 font-bold text-gray-500 text-gray-900  w-fit hover:underline decoration-green-500 transition flex gap-4 max-auto'> 
☻Skills
</h2>
<span className='leading-8 text-base mr-3 text-gray-500' >
       HTML        
    <br />
       CSS
    <br />
       JavaScript
     <br />
       React 
        <br />
       Tailwindcss
        <br />
</span> */}
      {/* Skilll */}
      
         <h2 className='text-3xl mt-9 font-bold cursor-pointer  text-gray-500  text-gray-900  w-fit hover:underline decoration-orange-200  transition flex gap-4 max-auto'> 
        
☻Skills
</h2>
     <div className='flex  flex-wrap cursor-pointer gap-3 mt-3'>
      {["HTML",  "CSS", "JavaScript", "React", "TailwindCSS"].map((skill)=> (
        <span
        key={skill}
        className='rounded-xl border border-orange-200  cursor-pointer bg-pink-50 px-5 py-3 font-semibold  bg-gradient-to-r from-orange-400 to-green-400 ml-2  bg-clip-text text-transparent italic font-serif transition duration-200 hover:translate-y-1 hover:bg-orange-300 hover:text-orange'
        >
          {skill}
        </span>
      ))}
     </div>

   
    </div>
      </div>
  )
}

export default About