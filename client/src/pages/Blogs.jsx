import React from 'react'
import triacLogo1 from '../assets/TRIAC LOGO 1.svg';

function Blogs({ id }) {
  return (
    <>
      {/* Heading Section */}
      <div className="w-full bg-transparent py-40 px-5 mt-500">
        <h2 className="font-semibold text-3xl md:text-4xl text-center text-sky-400">
          OUR BLOGS
        </h2>
      </div>

  {/* White box section below OUR BLOGS header */}
<div id={id} className="w-full bg-transparent py-16 px-5">
  <div id="classname" className="flex justify-center mt-6">
    <div className="rounded-xl shadow-md bg-white text-gray-700 p-10 w-full md:w-3/4 border border-gray-200 leading-relaxed">
      
      <div className="flex items-start">
        {/* Left Image */}
        <img
          src={triacLogo1}
          alt="TRIAC Logo 1"
          className="w-32 h-32 object-fill mr-50"/>
       

        {/* Text beside image */}
        <div>
          <h3 className="font-semibold text-lg mb-4">🚧 Blogs Coming Soon...</h3>
          The TRIAC website is the official online platform of the TRIAC Club.
          It serves as a hub for students who are passionate about technology and innovation.
          The site beautifully reflects the vision and mission of the club.
           clean and modern design makes it simple to explore.
          Visitors can immediately find updates about upcoming events on the homepage.
          The About section explains the goals and values of TRIAC.
          It highlights how the club focuses on building technical growth among students.
          Achievements from past years are also proudly displayed.
          There is detailed information about workshops and seminars.Hackathons and competitions get a dedicated spotlight.
          {/* 👉 Continue all other paragraphs here */}
    
        </div>
      </div>

    </div>
  </div>
</div>


    </>
  )
}

export default Blogs
