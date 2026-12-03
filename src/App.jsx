import React from 'react'
import { Navbar } from './components/Navbar'
import About from './pages/About'
import Projects from './Projects'
import Contact from './pages/Contact'
import { h2 } from 'framer-motion/client'
import Home from './components/Home'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Work from './pages/Work'


const App = () => {
  return (
     <BrowserRouter>
    <div className=' min-h-screen  ml-2  rounded-lg '>
      <Navbar /> 
    <Routes >
      <Route path='/' element={<Home />} />
      <Route path='/work' element={<Work />} />
      <Route path='/about' element={<About />} />
      <Route path='/contact' element={<Contact />} />
    </Routes > 
    </div>
    </BrowserRouter >
 

    
   

  )
}

export default App