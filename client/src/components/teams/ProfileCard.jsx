/* eslint-disable react/prop-types */
import { GithubIcon, InstagramIcon, Linkedin } from "lucide-react";
import React from "react";
import { NavLink } from "react-router-dom";

// eslint-disable-next-line react/prop-types
// {
//   "timestamp": "2024-03-21T05:58:52.258Z",
//   "fullName": "Daliya Debbarma ",
//   "enrollmentNumber": "22UEI038",
//   "roleInTriac": "Graphic design(member)",
//   "yourPhotoAccessibleDriveLink": "https://drive.google.com/drive/folders/1WB_zBtVn354Jrvvp7Q21RYNq_KSMM9Cc",
//   "linkedinProfileUrlPleaseKeepYourActive": "https://www.linkedin.com/in/daliya-debbarma-957819289?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
//   "instagramProfileUrl": "https://www.instagram.com/_._dly_._?igsh=MXIzM2pkbDNzOGMwMw=="
// }
const Card = ({ item }) => {
  return (
    <div className="relative group cursor-pointer w-64 h-80 bg-gray-200 rounded-lg overflow-hidden shadow-md">
      <img
        src={item.yourPhotoAccessibleDriveLink}
        alt="placeholder"
        className="w-full h-full object-cover"
      />
      {/* Blue overlay (z-index 10) */}
      <div className="absolute inset-0 bg-blue-500 opacity-0 group-hover:opacity-50 transition-opacity duration-300 z-10"></div>
      {/* Info overlay with text (z-index 20) */}
      <div className="absolute inset-0 flex flex-col justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 bg-gray-900 bg-opacity-75 text-white">
        <h3 className="text-lg font-semibold">{item.fullName}</h3>
        <p className="text-sm">{item.roleInTriac}</p>
        <div className="flex flex-row gap-4 mt-4">
          <NavLink to={item.linkedinProfileUrlPleaseKeepYourActive}>
            <span>
              <Linkedin size={30} className="bg-blue-700 rounded p-1" />
            </span>
          </NavLink>
          <span>
            <InstagramIcon size={30} className="bg-pink-700 rounded p-1" />
          </span>
          <span>
            <GithubIcon size={30} className="bg-black rounded p-1" />
          </span>
          <span>
            <Linkedin size={30} className="bg-[#645be6] rounded p-1" />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Card;
