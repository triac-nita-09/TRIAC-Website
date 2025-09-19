// ✅ Corrected Projects.jsx (inside pages folder)
import React from 'react'
import Projects from '../components/projects/Projects'; // ✅ FIXED IMPORT

const ProjectsPage = () => {
  return (
    <div className='w-full bg-transparent min-h-screen pt-10'>
      <Projects />
    </div>
  )
}

export default ProjectsPage;
