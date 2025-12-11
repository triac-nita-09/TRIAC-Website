import React, { useState } from 'react';
import { GithubIcon, InstagramIcon, Linkedin } from 'lucide-react';
import teamsData from '../../data/member.json';

const TeamsPageComp = () => {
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

        @keyframes pulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.5;
          }
        }

        .teams-section {
          min-height: 100vh;
          width: 100%;
          background: transparent;
          padding: 8rem 1.5rem 4rem;
          position: relative;
        }

        .teams-title {
          font-size: 3.5rem;
          background: linear-gradient(135deg, #00f0ff 0%, #0099ff 50%, #667eea 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-align: center;
          margin-bottom: 1rem;
          margin-top: -1.5rem; /* shift heading slightly upward */
          font-weight: 800;
          letter-spacing: 0.05em;
          animation: fadeInUp 0.8s ease;
          position: relative;
          z-index: 50;
        }

        .teams-subtitle {
          text-align: center;
          color: rgba(255, 255, 255, 0.7);
          font-size: 1.2rem;
          margin-bottom: 3rem;
          animation: fadeInUp 1s ease;
          background: transparent !important;
          position: relative;
          z-index: 50;    
        }

        .teams-cards {
          display: grid;
          grid-template-columns: repeat(1, 1fr);
          gap: 2rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        @media (min-width: 640px) {
          .teams-cards {
            grid-template-columns: repeat(2, 1fr);
          }
        }

        @media (min-width: 1024px) {
          .teams-cards {
            grid-template-columns: repeat(3, 1fr);
          }
        }

        @media (min-width: 1280px) {
          .teams-cards {
            grid-template-columns: repeat(4, 1fr);
          }
        }

        .team-card {
          background: linear-gradient(135deg, rgba(0, 240, 255, 0.1), rgba(0, 153, 255, 0.1));
          border-radius: 1.5rem;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          border: 2px solid rgba(0, 240, 255, 0.2);
          animation: fadeInUp 0.6s ease forwards;
          animation-delay: calc(var(--index) * 0.1s);
          opacity: 0;
          position: relative;
        }

        .team-card::before {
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

        .team-card:hover::before {
          left: 100%;
        }

        .team-card:hover {
          transform: translateY(-12px) scale(1.02);
          box-shadow: 0 25px 50px rgba(0, 240, 255, 0.4), 
                      0 0 0 3px rgba(0, 153, 255, 0.3);
          border-color: rgba(102, 126, 234, 0.6);
        }

        .team-image-wrapper {
          position: relative;
          overflow: hidden;
          height: 280px;
        }

        .team-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .team-card:hover .team-image {
          transform: scale(1.15);
        }

        .team-overlay {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          background: linear-gradient(to top, rgba(0, 0, 0, 0.9), transparent);
          padding: 1.5rem 1rem 1rem;
          transform: translateY(100%);
          transition: transform 0.4s ease;
        }

        .team-card:hover .team-overlay {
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

        .team-info {
          padding: 1.5rem;
        }

        .team-name {
          font-size: 1.3rem;
          background: linear-gradient(135deg, #00f0ff, #0099ff);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 700;
          margin-bottom: 0.5rem;
        }

        .team-role {
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 1rem;
          font-weight: 500;
        }

        .team-socials {
          display: flex;
          gap: 0.75rem;
          justify-content: center;
        }

        .social-icon {
          width: 36px;
          height: 36px;
          border-radius: 0.5rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .social-icon:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 16px rgba(0, 0, 0, 0.3);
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

        .modal-content {
          background: linear-gradient(135deg, rgba(0, 30, 40, 0.98), rgba(0, 50, 80, 0.98));
          border-radius: 2rem;
          max-width: 600px;
          width: 100%;
          max-height: 90vh;
          overflow-y: auto;
          position: relative;
          border: 2px solid rgba(0, 240, 255, 0.3);
          box-shadow: 0 30px 60px rgba(0, 0, 0, 0.5);
          animation: fadeInUp 0.4s ease;
        }

        .modal-header {
          position: relative;
          padding: 2rem;
          border-bottom: 2px solid rgba(0, 240, 255, 0.2);
          text-align: center;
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

        .modal-member-image {
          width: 180px;
          height: 180px;
          border-radius: 50%;
          object-fit: cover;
          border: 4px solid rgba(0, 240, 255, 0.5);
          box-shadow: 0 10px 30px rgba(0, 240, 255, 0.3);
          margin: 0 auto 1.5rem;
        }

        .modal-member-name {
          font-size: 2rem;
          background: linear-gradient(135deg, #00f0ff, #0099ff, #667eea);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 800;
          margin-bottom: 0.5rem;
        }

        .modal-member-role {
          font-size: 1.2rem;
          color: rgba(255, 255, 255, 0.9);
          margin-bottom: 0.5rem;
          font-weight: 500;
        }

        .modal-member-enrollment {
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.6);
          font-weight: 400;
        }

        .modal-body {
          padding: 2rem;
        }

        .modal-socials {
          display: flex;
          gap: 1rem;
          justify-content: center;
          padding: 1.5rem;
          background: rgba(0, 240, 255, 0.05);
          border-radius: 1rem;
        }

        .modal-social-link {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          border-radius: 0.75rem;
          transition: all 0.3s ease;
          text-decoration: none;
          color: white;
          font-weight: 500;
        }

        .modal-social-link:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.3);
        }

        .modal-social-link.linkedin {
          background: #0077b5;
        }

        .modal-social-link.instagram {
          background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
        }

        .modal-social-link.github {
          background: #333;
        }

        .info-text {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1rem;
          line-height: 1.6;
          text-align: center;
          margin-top: 1.5rem;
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
          background: linear-gradient(135deg, #00f0ff, #0099ff);
          border-radius: 10px;
        }

        .modal-content::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #0099ff, #667eea);
        }
      `}</style>

      <div className="teams-section">
        <h1 className="teams-title">Meet Our Team</h1>
        <p className="teams-subtitle">
          Passionate individuals driving innovation together
        </p>
        
        <div className="teams-cards">
          {teamsData.map((member, index) => (
            <div
              key={index}
              className="team-card"
              style={{ '--index': index }}
              onClick={() => setSelectedMember(member)}
            >
              <div className="team-image-wrapper">
                <img
                  src={member.yourPhotoAccessibleDriveLink}
                  alt={member.fullName}
                  className="team-image"
                  onError={(e) => e.target.src = 'default.jpg'}
                />
                <div className="team-overlay">
                  <div className="click-hint">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="12" cy="12" r="10"/>
                      <path d="M12 16v-4M12 8h.01"/>
                    </svg>
                    Click for more details
                  </div>
                </div>
              </div>
              
              <div className="team-info">
                <h2 className="team-name">{member.fullName}</h2>
                <p className="team-role">{member.roleInTriac}</p>
                
                <div className="team-socials" onClick={(e) => e.stopPropagation()}>
                  {member.linkedinProfileUrlPleaseKeepYourActive && (
                    <a 
                      href={member.linkedinProfileUrlPleaseKeepYourActive} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="social-icon linkedin-icon"
                    >
                      <Linkedin size={20} color="white" />
                    </a>
                  )}
                  
                  {member.instagramProfileUrl && 
                   member.instagramProfileUrl !== "" && 
                   member.instagramProfileUrl !== "Nil" && (
                    <a 
                      href={member.instagramProfileUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="social-icon instagram-icon"
                    >
                      <InstagramIcon size={20} color="white" />
                    </a>
                  )}
                  
                  {member.githubProfileUrl && 
                   member.githubProfileUrl !== "" && 
                   member.githubProfileUrl !== "Nil" && (
                    <a 
                      href={member.githubProfileUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="social-icon github-icon"
                    >
                      <GithubIcon size={20} color="white" />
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
                  src={selectedMember.yourPhotoAccessibleDriveLink}
                  alt={selectedMember.fullName}
                  className="modal-member-image"
                  onError={(e) => e.target.src = 'default.jpg'}
                />
                
                <h2 className="modal-member-name">{selectedMember.fullName}</h2>
                <p className="modal-member-role">{selectedMember.roleInTriac}</p>
                <p className="modal-member-enrollment">{selectedMember.enrollmentNumber}</p>
              </div>

              <div className="modal-body">
                <div className="modal-socials">
                  {selectedMember.linkedinProfileUrlPleaseKeepYourActive && (
                    <a 
                      href={selectedMember.linkedinProfileUrlPleaseKeepYourActive} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="modal-social-link linkedin"
                    >
                      <Linkedin size={20} />
                      <span>LinkedIn</span>
                    </a>
                  )}
                  
                  {selectedMember.instagramProfileUrl && 
                   selectedMember.instagramProfileUrl !== "" && 
                   selectedMember.instagramProfileUrl !== "Nil" && (
                    <a 
                      href={selectedMember.instagramProfileUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="modal-social-link instagram"
                    >
                      <InstagramIcon size={20} />
                      <span>Instagram</span>
                    </a>
                  )}
                  
                  {selectedMember.githubProfileUrl && 
                   selectedMember.githubProfileUrl !== "" && 
                   selectedMember.githubProfileUrl !== "Nil" && (
                    <a 
                      href={selectedMember.githubProfileUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="modal-social-link github"
                    >
                      <GithubIcon size={20} />
                      <span>GitHub</span>
                    </a>
                  )}
                </div>

                <p className="info-text">
                  Connect with {selectedMember.fullName.split(' ')[0]} on social media to stay updated with their work and contributions to TRIAC.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default TeamsPageComp;