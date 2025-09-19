import React from 'react';
import './TeamsPageComp.css';
import { GithubIcon, InstagramIcon, Linkedin } from 'lucide-react';
import teamsData from '../../data/member.json';

// const teamsData = [
//   {
//     fullName: "Daliya Debbarma",
//     enrollmentNumber: "22UEI038",
//     roleInTriac: "Graphic design (Member)",
//     yourPhotoAccessibleDriveLink: "https://drive.google.com/drive/folders/1WB_zBtVn354Jrvvp7Q21RYNq_KSMM9Cc",
//     linkedinProfileUrl: "https://www.linkedin.com/in/daliya-debbarma-957819289",
//     instagramProfileUrl: "https://www.instagram.com/_._dly_._"
//   },
//   {
//     fullName: "Diganta Das",
//     enrollmentNumber: "21UEI036",
//     roleInTriac: "Public Relations Executive Head",
//     yourPhotoAccessibleDriveLink: "https://drive.google.com/file/d/1Y5V5Q2wohD3vcE2QwxOcjmeGCqp72L09/view?usp=drivesdk",
//     linkedinProfileUrl: "https://www.linkedin.com/in/diganta-das-662589229",
//     instagramProfileUrl: "https://www.instagram.com/invites/contact/?i=yvizxvv8i0kq"
//   },
//   {
//     fullName: "Anushka Acharjee",
//     enrollmentNumber: "21UEI003",
//     roleInTriac: "Vice President (Management)",
//     yourPhotoAccessibleDriveLink: "https://drive.google.com/file/d/1TbxrtP7mLFOX7U_Eitf0m06w-MZfvVvr/view?usp=drivesdk",
//     linkedinProfileUrl: "https://www.linkedin.com/in/anushka-acharjee-57b6bb255",
//     instagramProfileUrl: "Nil"
//   },
//   // Add all other members here
// ];

const TeamsPageComp = () => {
    return (
        <div className="teams-section w-full min-h-screen">
            <h1 className="teams-title">Meet Our Teams</h1>
            
            <div className="teams-cards grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {teamsData.map((team, index) => (
                    <div key={index} className="team-card w-64 rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300">
                        <img
                            src={team.yourPhotoAccessibleDriveLink} // Updated to use individual team images
                            alt={team.fullName}
                            className="w-full h-48 object-cover"
                            onError={(e) => e.target.src = 'default.jpg'}
                        />
                        <div className="p-2 text-center">
                            <h2 className="text-lg font-semibold">{team.fullName}</h2>
                            <p className="text-sm">{team.roleInTriac}</p>
                        </div>
                        <div className="team-links flex justify-center gap-2 p-2">
                            <a href={team.linkedinProfileUrlPleaseKeepYourActive} target="_blank" rel="noopener noreferrer">
                                <Linkedin size={30} className="bg-[#645be6] rounded p-1" />
                            </a>
                            {team.instagramProfileUrl && team.instagramProfileUrl !== "" && team.instagramProfileUrl !== "Nil" && (
                                <a href={team.instagramProfileUrl} target="_blank" rel="noopener noreferrer">
                                    <InstagramIcon size={30} className="bg-pink-700 rounded p-1" />
                                </a>
                            )}
                            {team.githubProfileUrl && team.githubProfileUrl !== "" && team.githubProfileUrl !== "Nil" && (
                                <a href={team.githubProfileUrl} target="_blank" rel="noopener noreferrer">
                                    <GithubIcon size={30} className="bg-black rounded p-1" />
                                </a>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TeamsPageComp;
