import React from 'react'

const Projects = () => {
  return (
    <div id='projects'>
     <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

  <div className="rounded-xl overflow-hidden shadow-lg">
    <img src={project1} alt="Project 1"
      className="w-full h-52 object-cover" />
    <h2 className="p-3 font-bold">Project 1</h2>
  </div>

  <div className="rounded-xl overflow-hidden shadow-lg">
    <img src={project2} alt="Project 2"
      className="w-full h-52 object-cover" />
    <h2 className="p-3 font-bold">Project 2</h2>
  </div>

  <div className="rounded-xl overflow-hidden shadow-lg">
    <img src={project3} alt="Project 3"
      className="w-full h-52 object-cover" />
    <h2 className="p-3 font-bold">Project 3</h2>
  </div>

</div>
      </div>
  )
}

export default Projects