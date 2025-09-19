import React from 'react';
import './gallery.css';

// Import images
import eventImg from '../../assets/event-temp-img.jpg';
import project1 from '../../assets/project1.jpeg';
import project2 from '../../assets/project2.png';
import project3 from '../../assets/project3.jpeg';
import project4 from '../../assets/project4.jpeg';
import project5 from '../../assets/project5.jpeg';
import teamNew from '../../assets/TEAM-new.jpeg';
import teamNewPng from '../../assets/team-new.png';
// import newLogo from '../../assets/newLOGO.jpeg';
// import logo from '../../assets/logo.png';

const images = [
  eventImg,
  project1,
  project2,
  project3,
  project4,
  project5,
  teamNew,
  teamNewPng,
  // newLogo,
  // logo
];

const Gallery = () => {
  return (
    <div id="gallery" className="w-full bg-tansparent-100 py-40 px-5">
      {/* Heading */}
      <h2 className="font-semibold text-3xl md:text-4xl mb-8 text-center text-white-900">
        OUR MOMENTS
      </h2>

      {/* Grid of images */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {images.map((image, index) => (
          <div
            key={index}
            className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition duration-300"
          >
            <img
              src={image}
              alt={`Gallery image ${index + 1}`}
              className="w-full h-64 object-cover hover:scale-105 transition-transform duration-300"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
