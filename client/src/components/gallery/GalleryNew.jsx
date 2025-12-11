import React, { useState } from 'react';

// Import images
import eventImg from '../../assets/event-temp-img.jpg';
import project1 from '../../assets/project1.jpeg';
import project2 from '../../assets/project2.png';
import project3 from '../../assets/project3.jpeg';
import project4 from '../../assets/project4.jpeg';
import project5 from '../../assets/project5.jpeg';
import teamNew from '../../assets/TEAM-new.jpeg';
import teamNewPng from '../../assets/team-new.png';

const images = [
  eventImg,
  project1,
  project2,
  project3,
  project4,
  project5,
  teamNew,
  teamNewPng,
];

const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }

        @keyframes slideUp {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }

        .gallery-item {
          animation: fadeIn 0.6s ease-out forwards;
          animation-delay: calc(var(--index) * 0.1s);
          opacity: 0;
        }

        .gallery-item-inner {
          position: relative;
          overflow: hidden;
          border-radius: 1rem;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.1), rgba(168, 85, 247, 0.1));
        }

        .gallery-item-inner::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, rgba(99, 102, 241, 0.6), rgba(168, 85, 247, 0.6));
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: 1;
        }

        .gallery-item-inner:hover::before {
          opacity: 1;
        }

        .gallery-item-inner:hover {
          transform: translateY(-8px) scale(1.02);
          box-shadow: 0 20px 40px rgba(99, 102, 241, 0.4), 0 0 0 2px rgba(168, 85, 247, 0.3);
        }

        .gallery-item-inner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .gallery-item-inner:hover img {
          transform: scale(1.15) rotate(2deg);
        }

        .gallery-overlay-icon {
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%) scale(0);
          z-index: 10;
          color: white;
          font-size: 3rem;
          transition: transform 0.3s ease;
          pointer-events: none;
          opacity: 1;
        }

        .gallery-item-inner:hover .gallery-overlay-icon {
          transform: translate(-50%, -50%) scale(1);
        }

        .modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.95);
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          animation: fadeIn 0.3s ease;
          backdrop-filter: blur(10px);
        }

        .modal-content {
          max-width: 90vw;
          max-height: 90vh;
          animation: slideUp 0.4s ease;
          position: relative;
        }

        .modal-content img {
          max-width: 100%;
          max-height: 90vh;
          object-fit: contain;
          border-radius: 1rem;
          box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
        }

        .close-button {
          position: absolute;
          top: -3rem;
          right: 0;
          background: rgba(255, 255, 255, 0.2);
          border: 2px solid white;
          color: white;
          width: 3rem;
          height: 3rem;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          font-size: 1.5rem;
          font-weight: bold;
        }

        .close-button:hover {
          background: white;
          color: black;
          transform: rotate(90deg);
        }

        .gallery-title {
          background: linear-gradient(135deg, #6366f1, #a855f7, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 800;
          letter-spacing: 0.05em;
          text-shadow: 0 0 30px rgba(99, 102, 241, 0.3);
        }

        .gallery-subtitle {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1.125rem;
          margin-top: 0.5rem;
          font-weight: 300;
        }
      `}</style>

      <div id="gallery" className="w-full py-20 px-5" style={{ background: 'transparent' }}>
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="gallery-title text-4xl md:text-6xl mb-4">
            OUR MOMENTS
          </h2>
          <p className="gallery-subtitle">
            Capturing memories, celebrating achievements
          </p>
        </div>

        {/* Grid of images */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto relative z-10">
          {images.map((image, index) => (
            <div
              key={index}
              className="gallery-item"
              style={{ '--index': index }}
            >
              <div 
                className="gallery-item-inner h-64 cursor-pointer"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image}
                  alt={`Gallery moment ${index + 1}`}
                />
                <div className="gallery-overlay-icon">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    strokeWidth={2} 
                    stroke="currentColor" 
                    style={{ width: '3rem', height: '3rem' }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607zM10.5 7.5v6m3-3h-6" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal for full-size image */}
        {selectedImage && (
          <div 
            className="modal-backdrop" 
            onClick={() => setSelectedImage(null)}
          >
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <button 
                className="close-button"
                onClick={() => setSelectedImage(null)}
                aria-label="Close"
              >
                ×
              </button>
              <img src={selectedImage} alt="Full size view" />
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Gallery;