import React from 'react'
import ram from '../../assets/team-new.png' // Make sure this path is correct

function Teams({ id }) {
  return (
    <div id={id} className='w-full min-h-screen bg-gray-950 p-5 pt-10 md:pt-20'>
      <h2 className='font-semibold text-4xl md:text-5xl mb-10 text-center text-white'>
        MEET OUR TEAM
      </h2>
      <div className='flex justify-center items-center'>
        <img
          src={ram}
          alt="Ram"
          className='rounded-xl shadow-lg w-full max-w-md'
        />
      </div>
    </div>
  )
}

export default Teams
