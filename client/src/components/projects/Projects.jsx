import React from 'react';
import './project.css'; // Ensure the CSS file is correctly linked
import imgSrc from '../../assets/event-temp-img.jpg';
import one from '../../assets/project2.png'
import two from '../../assets/project1.jpeg'
import three from '../../assets/project3.jpeg'
import five from '../../assets/project5.jpeg'
import four from '../../assets/project4.jpeg'


const projectData = [
  {
    name: "Conveyor belt based colour sorting",
    date: "APRIL ,12 2025",
    description: "Let the Belt Decide – Smart Color Sorting in Motion",
    image: one // Replace with actual image paths
  },
  {
    name: "AC-Light Dimmer Circuit",
    date: "November 20, 2024",
    description: "Control the Glow – Smooth, Safe, and Efficient Light Dimming at Your Fingertips.",
    image: two
  },
  {
    name: "Gesture-Guided Obstacle Avoidance Car",
    date: "November 20, 2024",
    description: "Steered by Gestures, Guarded by Sensors.",
    image: three
  },
  {
    name: "Electronic Dice Simulator",
    date: "November 20, 2024",
    description: "Roll the Future – One Click at a Time.",
    image: five
  },
  {
    name: "RFID Smart Access Door Lock System",
    date: "November 20, 2024",
    description: "Your Card is the Key – Welcome to Next-Gen Security.",
    image: four
  },
  {
    name: "Workshop on AI in Instrumentation",
    date: "November 20, 2024",
    description: "Hands-on workshop on applications of AI in Instrumentation.",
    image: imgSrc
  },
  {
    name: "Workshop on AI in Instrumentation",
    date: "November 20, 2024",
    description: "Hands-on workshop on applications of AI in Instrumentation.",
    image: imgSrc
  }
];

const Projects = () => {
  return (
    <div className="projects-section w-full min-h-screen">
      <h1 className="projects-title">Projects</h1>
      <div className="projects-cards">
        {projectData.map((project, index) => (
          <div key={index} className="project-card">
            <img src={project.image} alt={project.name} className="project-image" />
            <div className="project-info">
              <h2 className="project-name">{project.name}</h2>
              <p className="project-date">{project.date}</p>
              <p className="project-description">{project.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Projects
