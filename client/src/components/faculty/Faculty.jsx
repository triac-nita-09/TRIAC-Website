import React, { useState, useEffect } from 'react';
import imgSrc from '../../assets/event-temp-img.jpg';
import pic1 from '../../assets/Teacher/jkr_sir.png';
import pic2 from '../../assets/Teacher/da_sir.png';
import pic3 from '../../assets/Teacher/subir_sir.png';
import pic4 from '../../assets/Teacher/yks_sir.png';
import pic5 from '../../assets/Teacher/ak_mam.png';
import pic6 from '../../assets/Teacher/pd_mam.png';
import pic8 from '../../assets/Teacher/rg_sir.png';

const facultyData = [
  {
    name: "Dr. Jayanta Kumar Rakshit",
    position: "HOD & Associate Professor",
    department: "Electronics and Instrumentation Engineering",
    email: "jayantarakshit.eie@nita.ac.in",
    image: pic1,
    qualification: "Ph.D. in Electronics Engineering, M.Tech., B.Tech.",
    specialization: "Signal Processing, Control Systems, Embedded Systems",
    experience: "15+ years in teaching and research",
    aim: "To foster innovation and excellence in electronics education, mentoring students to become leaders in technology and research."
  },
  {
    name: "Dr. Debanjan Acharyya",
    position: "Assistant Professor",
    department: "Electronics and Instrumentation Engineering",
    email: "iammdebanjan@gmail.com",
    image: pic2,
    qualification: "Ph.D., M.Tech., B.Tech. in Electronics",
    specialization: "VLSI Design, Digital Electronics, Microprocessors",
    experience: "10+ years in academics",
    aim: "To bridge the gap between theoretical knowledge and practical applications, inspiring students to pursue cutting-edge research."
  },
  {
    name: "Dr. Subir Das",
    position: "Assistant Professor",
    department: "Electronics and Instrumentation Engineering",
    email: "subir.mcet@gmail.com",
    image: pic3,
    qualification: "Ph.D. in Instrumentation, M.Tech., B.E.",
    specialization: "Instrumentation Systems, Sensor Technology, IoT",
    experience: "12+ years in teaching",
    aim: "To develop smart instrumentation solutions and cultivate analytical thinking among students for real-world problem solving."
  },
  {
    name: "Dr. Yogesh Kumar Sariya",
    position: "Assistant Professor",
    department: "Electronics and Instrumentation Engineering",
    email: "yogesh.sariyal@gmail.com",
    image: pic4,
    qualification: "Ph.D., M.E., B.E. in Electronics",
    specialization: "Communication Systems, Antenna Design, RF Engineering",
    experience: "8+ years in research and teaching",
    aim: "To advance wireless communication technologies and inspire students to innovate in the field of RF and microwave engineering."
  },
  {
    name: "Dr. Aparupa Kar",
    position: "Assistant Professor (Contractual)",
    department: "Electronics and Instrumentation Engineering",
    email: "goldylocks1990@gmail.com",
    image: pic5,
    qualification: "Ph.D., M.Tech. in Electronics Engineering",
    specialization: "Power Electronics, Renewable Energy, Circuit Design",
    experience: "6+ years in academics",
    aim: "To promote sustainable energy solutions through power electronics and empower students with green technology skills."
  },
  {
    name: "Dr. Priyanka Dey",
    position: "Assistant Professor (Contractual)",
    department: "Electronics and Instrumentation Engineering",
    email: "priyankadey.mtech@gmail.com",
    image: pic6,
    qualification: "Ph.D., M.Tech. in Instrumentation",
    specialization: "Biomedical Instrumentation, Signal Processing",
    experience: "5+ years in teaching",
    aim: "To develop innovative biomedical devices that improve healthcare and inspire students to contribute to medical technology."
  },
  {
    name: "Mrs. Priyanka Roy Goswami",
    position: "Assistant Professor (Contractual)",
    department: "Electronics and Instrumentation Engineering",
    email: "priyankad198219@gmail.com",
    image: imgSrc,
    qualification: "M.Tech. in Electronics, B.Tech.",
    specialization: "Digital Signal Processing, Embedded Systems",
    experience: "4+ years in academics",
    aim: "To nurture creativity and technical excellence in students, preparing them for successful careers in electronics industry."
  },
  {
    name: "Dr. Rupam Gupta Roy",
    position: "Assistant Professor (Contractual)",
    department: "Electronics and Instrumentation Engineering",
    email: "rupamguptaroy05@gmail.com",
    image: pic8,
    qualification: "Ph.D., M.Tech., B.Tech. in Electronics",
    specialization: "Machine Learning, Image Processing, AI in Electronics",
    experience: "7+ years in research",
    aim: "To integrate artificial intelligence with electronics systems, fostering innovation at the intersection of AI and hardware."
  }
];

const Faculty = () => {
  const [loading, setLoading] = useState(false);
  const [imagesLoaded, setImagesLoaded] = useState(0);
  const [selectedFaculty, setSelectedFaculty] = useState(null);

  const handleImageLoad = () => {
    setImagesLoaded((prevCount) => prevCount + 1);
  };

  useEffect(() => {
    if (imagesLoaded === facultyData.length) {
      setLoading(false);
    }
  }, [imagesLoaded]);

  return (
    <>
      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes shimmer {
          0% {
            background-position: -1000px 0;
          }
          100% {
            background-position: 1000px 0;
          }
        }

        @keyframes float {
          0%, 100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .faculty-section {
          min-height: 100vh;
          width: 100%;
          background: transparent;
          padding: 4rem 1.5rem;
          position: relative;
        }

        .faculty-title {
          font-size: 3.5rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-align: center;
          margin-bottom: 1rem;
          font-weight: 800;
          padding: 2rem 1rem;
          letter-spacing: 0.05em;
          animation: fadeInUp 0.8s ease;
        }

        .faculty-subtitle {
          text-align: center;
          color: rgba(255, 255, 255, 0.7);
          font-size: 1.2rem;
          margin-bottom: 3rem;
          animation: fadeInUp 1s ease;
        }

        .faculty-cards {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 2rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        @media (min-width: 640px) {
          .faculty-cards {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .faculty-cards {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (min-width: 1280px) {
          .faculty-cards {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .faculty-card {
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
          border-radius: 1.5rem;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border: 2px solid rgba(102, 126, 234, 0.2);
          animation: fadeInUp 0.6s ease forwards;
          animation-delay: calc(var(--index) * 0.1s);
          opacity: 0;
          position: relative;
        }

        .faculty-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.1),
            transparent
          );
          transition: left 0.5s;
        }

        .faculty-card:hover::before {
          left: 100%;
        }

        .faculty-card:hover {
          transform: translateY(-12px) scale(1.02);
          box-shadow: 0 25px 50px rgba(102, 126, 234, 0.4), 
                      0 0 0 3px rgba(118, 75, 162, 0.3);
          border-color: rgba(240, 147, 251, 0.6);
        }

        .faculty-image-wrapper {
          position: relative;
          overflow: hidden;
          height: 280px;
        }

        .faculty-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .faculty-card:hover .faculty-image {
          transform: scale(1.1);
        }

        .faculty-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent);
          padding: 1.5rem 1rem 1rem;
          transform: translateY(100%);
          transition: transform 0.4s ease;
        }

        .faculty-card:hover .faculty-overlay {
          transform: translateY(0);
        }

        .click-hint {
          color: rgba(255, 255, 255, 0.9);
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 500;
        }

        .faculty-info {
          padding: 1.5rem;
        }

        .faculty-name {
          font-size: 1.3rem;
          background: linear-gradient(135deg, #667eea, #764ba2);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .faculty-position {
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 0.5rem;
          font-weight: 500;
        }

        .faculty-email {
          font-size: 0.9rem;
          margin-top: 0.5rem;
        }

        .email-link {
          color: #f093fb;
          text-decoration: none;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
        }

        .email-link:hover {
          color: #667eea;
          transform: translateX(3px);
        }

        /* Modal Styles */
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
          animation: fadeInUp 0.3s ease;
          backdrop-filter: blur(10px);
          overflow-y: auto;
        }

        .modal-content {
          background: linear-gradient(135deg, rgba(20, 20, 40, 0.98), rgba(40, 20, 60, 0.98));
          border-radius: 2rem;
          max-width: 900px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          border: 2px solid rgba(102, 126, 234, 0.3);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
          animation: fadeInUp 0.4s ease;
        }

        .modal-header {
          position: relative;
          padding: 2rem;
          border-bottom: 2px solid rgba(102, 126, 234, 0.2);
        }

        .close-modal-btn {
          position: absolute;
          top: 1rem;
          right: 1rem;
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(255, 255, 255, 0.3);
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

        .close-modal-btn:hover {
          background: white;
          color: black;
          transform: rotate(90deg);
        }

        .modal-faculty-header {
          display: flex;
          gap: 2rem;
          align-items: center;
          flex-wrap: wrap;
        }

        .modal-faculty-image {
          width: 150px;
          height: 150px;
          border-radius: 1rem;
          object-fit: cover;
          border: 3px solid rgba(102, 126, 234, 0.5);
          box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
        }

        .modal-faculty-basic {
          flex: 1;
          min-width: 250px;
        }

        .modal-faculty-name {
          font-size: 2rem;
          background: linear-gradient(135deg, #667eea, #764ba2, #f093fb);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 800;
          margin-bottom: 0.5rem;
        }

        .modal-faculty-position {
          font-size: 1.2rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 0.3rem;
          font-weight: 500;
        }

        .modal-faculty-dept {
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.7);
        }

        .modal-body {
          padding: 2rem;
        }

        .detail-section {
          margin-bottom: 2rem;
          padding: 1.5rem;
          background: rgba(102, 126, 234, 0.05);
          border-radius: 1rem;
          border-left: 4px solid #667eea;
        }

        .detail-label {
          font-size: 0.9rem;
          color: #f093fb;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .detail-content {
          color: rgba(255, 255, 255, 0.9);
          font-size: 1.05rem;
          line-height: 1.6;
        }

        .loader-container {
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          flex-direction: column;
          gap: 1rem;
        }

        .loader {
          border: 8px solid rgba(102, 126, 234, 0.2);
          border-radius: 50%;
          border-top: 8px solid #667eea;
          width: 80px;
          height: 80px;
          animation: spin 1s linear infinite;
        }

        .loader-text {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1.1rem;
        }

        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        /* Scrollbar Styling */
        .modal-content::-webkit-scrollbar {
          width: 8px;
        }

        .modal-content::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 10px;
        }

        .modal-content::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #667eea, #764ba2);
          border-radius: 10px;
        }

        .modal-content::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #764ba2, #f093fb);
        }
      `}</style>

      <div className="faculty-section">
        {loading ? (
          <div className="loader-container">
            <div className="loader"></div>
            <div className="loader-text">Loading Faculty Members...</div>
          </div>
        ) : (
          <>
            <h1 className="faculty-title">Meet Our Faculty</h1>
            <p className="faculty-subtitle">
              Dedicated educators shaping the future of technology
            </p>
            <div className="faculty-cards">
              {facultyData.map((faculty, index) => (
                <div
                  key={index}
                  className="faculty-card"
                  style={{ '--index': index }}
                  onClick={() => setSelectedFaculty(faculty)}
                >
                  <div className="faculty-image-wrapper">
                    <img
                      src={faculty.image}
                      alt={faculty.name}
                      className="faculty-image"
                      onLoad={handleImageLoad}
                    />
                    <div className="faculty-overlay">
                      <div className="click-hint">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <circle cx="12" cy="12" r="10"/>
                          <path d="M12 16v-4M12 8h.01"/>
                        </svg>
                        Click for more details
                      </div>
                    </div>
                  </div>
                  <div className="faculty-info">
                    <h2 className="faculty-name">{faculty.name}</h2>
                    <p className="faculty-position">{faculty.position}</p>
                    <p className="faculty-email">
                      <a
                        href={`mailto:${faculty.email}`}
                        className="email-link"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                          <polyline points="22,6 12,13 2,6"/>
                        </svg>
                        {faculty.email}
                      </a>
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Modal */}
        {selectedFaculty && (
          <div
            className="modal-backdrop"
            onClick={() => setSelectedFaculty(null)}
          >
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <button
                  className="close-modal-btn"
                  onClick={() => setSelectedFaculty(null)}
                  aria-label="Close"
                >
                  ×
                </button>
                <div className="modal-faculty-header">
                  <img
                    src={selectedFaculty.image}
                    alt={selectedFaculty.name}
                    className="modal-faculty-image"
                  />
                  <div className="modal-faculty-basic">
                    <h2 className="modal-faculty-name">{selectedFaculty.name}</h2>
                    <p className="modal-faculty-position">{selectedFaculty.position}</p>
                    <p className="modal-faculty-dept">{selectedFaculty.department}</p>
                  </div>
                </div>
              </div>

              <div className="modal-body">
                <div className="detail-section">
                  <div className="detail-label">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 10v6M2 10l10-5 10 5-10 5z"/>
                      <path d="M6 12v5c3 3 9 3 12 0v-5"/>
                    </svg>
                    Qualification
                  </div>
                  <div className="detail-content">{selectedFaculty.qualification}</div>
                </div>

                <div className="detail-section">
                  <div className="detail-label">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <polyline points="12 6 12 12 16 14"/>
                    </svg>
                    Experience
                  </div>
                  <div className="detail-content">{selectedFaculty.experience}</div>
                </div>

                <div className="detail-section">
                  <div className="detail-label">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                      <path d="M2 17l10 5 10-5M2 12l10 5 10-5"/>
                    </svg>
                    Specialization
                  </div>
                  <div className="detail-content">{selectedFaculty.specialization}</div>
                </div>

                <div className="detail-section">
                  <div className="detail-label">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                      <polyline points="22 4 12 14.01 9 11.01"/>
                    </svg>
                    Vision & Aim
                  </div>
                  <div className="detail-content">{selectedFaculty.aim}</div>
                </div>

                <div className="detail-section">
                  <div className="detail-label">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                    Contact
                  </div>
                  <div className="detail-content">
                    <a href={`mailto:${selectedFaculty.email}`} className="email-link">
                      {selectedFaculty.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Faculty;