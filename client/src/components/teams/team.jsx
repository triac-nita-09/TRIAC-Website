import React, { useState } from 'react';
import { Linkedin, Instagram, Github } from 'lucide-react';

// Replace these with your actual images
import presidentImg from '../../assets/team-new.png';
import vicePresidentImg from '../../assets/team-new.png';
import secretaryImg from '../../assets/team-new.png';

const leadershipData = [
  {
    name: "John Doe",
    position: "President",
    department: "Electronics and Instrumentation Engineering",
    enrollmentNumber: "21UEI001",
    image: presidentImg,
    bio: "Leading TRIAC with vision and dedication to foster innovation and technical excellence among students.",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    github: "https://github.com"
  },
  {
    name: "Jane Smith",
    position: "Vice President",
    department: "Electronics and Instrumentation Engineering",
    enrollmentNumber: "21UEI002",
    image: vicePresidentImg,
    bio: "Supporting the club's mission to provide hands-on learning experiences and mentorship to all members.",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    github: "https://github.com"
  },
  {
    name: "Mike Johnson",
    position: "General Secretary",
    department: "Electronics and Instrumentation Engineering",
    enrollmentNumber: "21UEI003",
    image: secretaryImg,
    bio: "Managing club operations and ensuring smooth coordination of all activities and events.",
    linkedin: "https://linkedin.com",
    instagram: "https://instagram.com",
    github: "https://github.com"
  }
];

const team = ({ id }) => {
  const [selectedMember, setSelectedMember] = useState(null);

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

        .leadership-section {
          min-height: 100vh;
          width: 100%;
          background: transparent;
          padding: 8rem 1.5rem 4rem;
          position: relative;
        }

        .leadership-title {
          font-size: 3.5rem;
          background: linear-gradient(135deg, #00f0ff 0%, #0099ff 50%, #667eea 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-align: center;
          margin-bottom: 1rem;
          padding: 0.1rem 1.5rem 1rem;
          font-weight: 800;
          letter-spacing: 0.05em;
          animation: fadeInUp 0.8s ease;
        }

        .leadership-subtitle {
          text-align: center;
          color: rgba(255, 255, 255, 0.7);
          font-size: 1.2rem;
          margin-bottom: 4rem;
          animation: fadeInUp 1s ease;
        }

        .leadership-cards {
          display: flex;
          justify-content: center;
          align-items: stretch;
          gap: 2.5rem;
          max-width: 1200px;
          margin: 0 auto;
          flex-wrap: wrap;
        }

        .leadership-card {
          background: linear-gradient(135deg, rgba(0, 240, 255, 0.1), rgba(0, 153, 255, 0.1));
          border-radius: 1.5rem;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border: 2px solid rgba(0, 240, 255, 0.3);
          animation: fadeInUp 0.6s ease forwards;
          animation-delay: calc(var(--index) * 0.15s);
          opacity: 0;
          position: relative;
          width: 320px;
          flex-shrink: 0;
        }

        @media (max-width: 1024px) {
          .leadership-cards {
            flex-direction: column;
            align-items: center;
          }
          
          .leadership-card {
            width: 100%;
            max-width: 400px;
          }
        }

        .leadership-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.15),
            transparent
          );
          transition: left 0.5s;
        }

        .leadership-card:hover::before {
          left: 100%;
        }

        .leadership-card:hover {
          transform: translateY(-15px) scale(1.03);
          box-shadow: 0 30px 60px rgba(0, 240, 255, 0.5), 
                      0 0 0 4px rgba(0, 153, 255, 0.4);
          border-color: rgba(102, 126, 234, 0.8);
        }

        .leadership-image-wrapper {
          position: relative;
          overflow: hidden;
          height: 320px;
        }

        .leadership-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .leadership-card:hover .leadership-image {
          transform: scale(1.15);
        }

        .leadership-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.95), transparent);
          padding: 2rem 1rem 1rem;
          transform: translateY(100%);
          transition: transform 0.4s ease;
        }

        .leadership-card:hover .leadership-overlay {
          transform: translateY(0);
        }

        .click-hint {
          color: rgba(255, 255, 255, 0.9);
          font-size: 0.95rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
        }

        .leadership-info {
          padding: 2rem 1.5rem;
          text-align: center;
        }

        .leadership-position {
          font-size: 0.9rem;
          color: #00f0ff;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.15em;
          margin-bottom: 0.75rem;
        }

        .leadership-name {
          font-size: 1.6rem;
          background: linear-gradient(135deg, #00f0ff, #0099ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 800;
          margin-bottom: 0.5rem;
        }

        .leadership-department {
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.7);
          margin-bottom: 1.25rem;
          line-height: 1.4;
        }

        .leadership-socials {
          display: flex;
          gap: 0.75rem;
          justify-content: center;
        }

        .social-icon {
          width: 38px;
          height: 38px;
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .social-icon:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.4);
        }

        .linkedin-icon {
          background: #0077b5;
        }

        .instagram-icon {
          background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
        }

        .github-icon {
          background: #333;
        }

        /* Modal Styles */
        .modal-backdrop {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.95);
          z-index: 99999;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
          animation: fadeInUp 0.3s ease;
          backdrop-filter: blur(10px);
          overflow-y: auto;
        }

        .modal-content::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #0099ff, #667eea);
        }
        .modal-backdrop {
          background: rgba(0, 0, 0, 0.75);
          backdrop-filter: blur(5px);
        }

        .modal-content {
          max-height: 80vh;
          overflow-y: auto;
}
      `}</style>

      <div id={id} className="leadership-section">
        <h1 className="leadership-title">Our Leadership</h1>
        <p className="leadership-subtitle">
          Meet the dedicated leaders driving TRIAC forward
        </p>
        
        <div className="leadership-cards">
          {leadershipData.map((member, index) => (
            <div
              key={index}
              className="leadership-card"
              style={{ '--index': index }}
              onClick={() => setSelectedMember(member)}
            >
              <div className="leadership-image-wrapper">
                <img
                  src={member.image}
                  alt={member.name}
                  className="leadership-image"
                />
                <div className="leadership-overlay">
                  <div className="click-hint">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <path d="M12 16v-4M12 8h.01"/>
                    </svg>
                    Click to learn more
                  </div>
                </div>
              </div>
              
              <div className="leadership-info">
                <p className="leadership-position">{member.position}</p>
                <h2 className="leadership-name">{member.name}</h2>
                <p className="leadership-department">{member.department}</p>
                
                <div className="leadership-socials" onClick={(e) => e.stopPropagation()}>
                  {member.linkedin && (
                    <a 
                      href={member.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="social-icon linkedin-icon"
                    >
                      <Linkedin size={20} color="white" />
                    </a>
                  )}
                  
                  {member.instagram && (
                    <a 
                      href={member.instagram} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="social-icon instagram-icon"
                    >
                      <Instagram size={20} color="white" />
                    </a>
                  )}
                  
                  {member.github && (
                    <a 
                      href={member.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="social-icon github-icon"
                    >
                      <Github size={20} color="white" />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {selectedMember && (
          <div
            className="modal-backdrop"
            onClick={() => setSelectedMember(null)}
          >
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <button
                  className="close-modal-btn"
                  onClick={() => setSelectedMember(null)}
                  aria-label="Close"
                >
                  ×
                </button>
                
                <img
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  className="modal-member-image"
                />
                
                <p className="modal-position">{selectedMember.position}</p>
                <h2 className="modal-member-name">{selectedMember.name}</h2>
                <p className="modal-member-enrollment">{selectedMember.enrollmentNumber}</p>
                <p className="modal-member-dept">{selectedMember.department}</p>
              </div>

              <div className="modal-body">
                <div className="modal-bio">
                  <div className="modal-bio-label">About</div>
                  <div className="modal-bio-text">{selectedMember.bio}</div>
                </div>

                <div className="modal-socials">
                  {selectedMember.linkedin && (
                    <a 
                      href={selectedMember.linkedin} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="modal-social-link linkedin"
                    >
                      <Linkedin size={22} />
                      <span>LinkedIn</span>
                    </a>
                  )}
                  
                  {selectedMember.instagram && (
                    <a 
                      href={selectedMember.instagram} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="modal-social-link instagram"
                    >
                      <Instagram size={22} />
                      <span>Instagram</span>
                    </a>
                  )}
                  
                  {selectedMember.github && (
                    <a 
                      href={selectedMember.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="modal-social-link github"
                    >
                      <Github size={22} />
                      <span>GitHub</span>
                    </a>
                  )}
                  {/* Modal */}
                  {selectedMember && (
                    <div
                      className="modal-backdrop"
                      onClick={() => setSelectedMember(null)}  // This enables click-outside-to-close
                      >
                    <div 
                      className="modal-content max-w-2xl mx-auto bg-gradient-to-br from-[rgba(0,240,255,0.1)] to-[rgba(0,153,255,0.1)] border-2 border-[rgba(0,240,255,0.3)] rounded-2xl p-8 relative"
                      onClick={(e) => e.stopPropagation()}  // Prevents modal from closing when clicking inside
                      >
                      {/* Close button */}
                    <button
                      className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-all"
                      onClick={() => setSelectedMember(null)}
                      >
                      ×
                    </button>
      
                  {/* Rest of your modal content */}
                  </div>
                </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};



export default team;