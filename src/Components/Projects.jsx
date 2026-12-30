import React, { useState } from 'react';
import { FaGithub, FaExternalLinkAlt, FaCode, FaFolderOpen, FaMicrochip, FaGlobe, FaBrain } from 'react-icons/fa';
import linecarImage from '../Images/linecar.jpeg';
import plantImage from '../Images/plant.jpg';
import dbms from '../Images/dbms.png';
import ma1 from '../Images/ma1.png';
import wave from '../Images/wave.png';
import box from '../Images/box.png';
import wall from '../Images/wall.png';
import led from '../Images/led.jpg';
import dis from '../Images/dis.jpg';
import addRobot from '../Images/addRobot.jpg';
import spotBot from '../Images/spotBot.png';

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      title: "SAHAYAK",
      githubLink: "https://github.com/SambhavJain-22/Sahayak-AI",
      type: "Voice-first AI assistant",
      description: "WhatsApp assistant and mobile web app that explain Ayushman Bharat PM-JAY with guided Q&A, built for users with low literacy. 2nd Runner-Up, MIT India IRS Hackathon 2026 (Team Nexora).",
      technologies: ["Python", "FastAPI", "Mistral", "RAG", "Sarvam", "WhatsApp Cloud API"],
      category: "AI/ML",
      featured: true,
    },
    {
      title: "ChatPDF-RAG",
      type: "Retrieval-augmented generation",
      description: "Ask questions about a PDF and get answers grounded in its text, using MMR retrieval over a Chroma vector store.",
      technologies: ["LangChain", "Mistral", "ChromaDB", "Streamlit"],
      category: "AI/ML",
      githubLink: "https://github.com/SambhavJain-22/ChatPDF-RAG",
      liveLink: "https://chatpdf-rag-sambhavjain.streamlit.app",
      featured: true,
    },
    {
      title: "Crop Disease Prediction",
      githubLink: "https://github.com/SambhavJain-22/crop-disease-prediction-system",
      type: "Computer vision",
      description: "CNN trained on 2,100+ potato leaf images, reaching 96% validation accuracy, served through FastAPI to web and mobile apps.",
      technologies: ["TensorFlow", "Keras", "FastAPI", "React", "React Native"],
      category: "AI/ML",
      featured: true,
    },
    {
      title: "RetailMitra",
      githubLink: "https://github.com/SambhavJain-22/retailMitra",
      type: "Offline-first Android app",
      description: "Inventory and sales app for small retail shops that works without internet. Field-tested with 10+ shop owners.",
      image: ma1,
      technologies: ["Flutter", "SQLite"],
      category: "Software Application",
      featured: true,
    },
    {
      title: "Admission Assistant Robot",
      githubLink: "https://github.com/SambhavJain-22/Admission-Assitant-Robot",
      type: "Campus robot",
      description: "Recognizes faces with 85% accuracy and gives visitors a tour of the campus.",
      image: addRobot,
      technologies: ["ESP32-CAM", "Edge Impulse", "Blynk", "DFPlayer Mini", "I2C LCD"],
      category: "Robotics/IoT",
      featured: true,
    },
    {
      title: "Spot Robot",
      type: "Mechanical CAD Design",
      description: "Designed a quadruped Spot-style robot in SolidWorks, including full mechanical structure, sensor mounts, and CAD assemblies.",
      image: spotBot,
      technologies: ["SolidWorks", "CAD", "Mechanical Design"],
      category: "Robotics/IoT",
      featured: true,
    },
    {
      title: "Wall Painting Machine",
      type: "Mechatronics",
      description: "Developed an automated wall painting machine that uses a robotic mechanism to paint surfaces efficiently, reducing manual effort.",
      image: wall,
      technologies: ["Arduino", "Stepper Motors", "Lead Screws", "PID Control", "CNC Firmware", "Gear Mechanism"],
      category: "Robotics/IoT",
    },
    {
      title: "8x8 LED Matrix Display",
      type: "Embedded System",
      description: "An 8×8 LED matrix driven by shift registers and an Arduino, with custom animations and scrolling text.",
      image: dis,
      technologies: ["Arduino", "74HC595 Shift Registers","Transistors", "PCB Design"],
      category: "Robotics/IoT",
    },
    {
      title: "Smart Medicine Box",
      type: "IoT Health Device",
      description: "A pill reminder that alerts users by buzzer, LED and mobile notification, with remote scheduling from an app dashboard.",
      image: box,
      technologies: ["ESP32","RTC", "Buzzer", "LEDs","Blynk - Cloud", ],
      category: "Robotics/IoT",
    },
    {
      title: "Line Following Bot",
      type: "Autonomous Robot",
      description: "Designed an autonomous robot that follows a predefined path using IR sensors.",
      image: linecarImage,
      technologies: ["Arduino", "IR Sensors", "Motors"],
      category: "Robotics/IoT",
    },
    {
      title: "Wave Mouse",
      type: "IoT",
      description: "Developed a hands-free mouse using gyroscope sensors and Arduino Pro Micro for accessibility.",
      image: wave,
      technologies: ["Arduino Pro Micro", "Gyroscope Sensor"],
      category: "Robotics/IoT",
    },
    {
      title: "36x8 LED Display with Bluetooth",
      type: "IoT Display System",
      description: "A LED panel that displays dynamic text and graphics received over Bluetooth. Includes a mobile app to update messages in real time.",
      image: led,
      technologies: ["ESP-32", "NeoPixel"],
      category: "Robotics/IoT",
    },
    {
      title: "Plant Growing Kit",
      type: "Web Application",
      description: "Created a web application for plant enthusiasts to track and get expert feedback on plant growth.",
      image: plantImage,
      technologies: ["HTML", "CSS", "JavaScript"],
      category: "Software Application",
    },
    {
      title: "Student Activity Tracker",
      type: "Database Project",
      description: "A database system to log student activities, events, and performance metrics with reporting dashboards for teachers and admins.",
      image: dbms,
      technologies: ["MySQL", "Python"],
      category: "Software Application",
    },
    {
      title: "Obstacle Avoiding Robot with Telematics",
      githubLink: "https://github.com/SambhavJain-22/IoT-Robot-with-Telematics",
      type: "Autonomous Robot",
      description: "Built an intelligent robot using ESP32 that avoids obstacles autonomously and sends real-time temperature and humidity data through a web dashboard.",
      technologies: ["ESP32", "L298N", "Ultrasonic Sensor", "DHT11", "IoT"],
      category: "Robotics/IoT",
    }
  ];

const categories = [
  { id: 'all', name: 'All Projects', icon: <FaFolderOpen /> },
  { id: 'AI/ML', name: 'AI/ML', icon: <FaBrain /> },
  { id: 'Robotics/IoT', name: 'Robotics/IoT', icon: <FaMicrochip /> },
  { id: 'Software Application', name: 'Software Application', icon: <FaGlobe /> },
];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);
  const featured = filteredProjects.filter(project => project.featured);
  const more = filteredProjects.filter(project => !project.featured);

  return (
    <div className="min-h-screen py-20 px-4 bg-gradient-to-b from-gray-900 via-gray-900 to-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-4xl md:text-5xl pb-3 font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-blue-400 bg-clip-text text-transparent animate-gradient-x mb-6 leading-[1.2]">
            Engineering Projects
          </h1>
          <p className="text-gray-400 text-lg md:text-xl">
            AI/ML applications, mobile apps, robotics and IoT builds
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-6 mb-16">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => setActiveFilter(category.id)}
              className={`px-8 py-3 rounded-full transition-all duration-300 flex items-center gap-3 text-lg
                ${activeFilter === category.id 
                  ? 'bg-gradient-to-r from-blue-600 to-blue-400 text-white shadow-lg shadow-blue-500/20' 
                  : 'bg-gray-800/50 text-gray-400 hover:bg-gray-700/50 hover:text-white'}`}
            >
              {category.icon}
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map(project => (
            <div key={project.title} className="group relative bg-gradient-to-b from-gray-800/50 to-gray-900/50 rounded-xl overflow-hidden border border-gray-700/50 hover:border-blue-500/50 transition-all duration-500 backdrop-blur-sm hover:transform hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-500/10">
              {project.image && (
                <div className="relative h-48 overflow-hidden bg-gray-900">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="absolute inset-0 w-full h-full object-contain group-hover:scale-110 transition-transform duration-300" 
                    onError={(e) => { 
                      e.target.src = 'https://placehold.co/600x400/1f2937/64748b?text=Project+Image'; 
                      e.target.onerror = null; 
                    }} 
                  />
                </div>
              )}
              <div className="p-8 space-y-6">
                <h3 className="text-2xl font-semibold text-white group-hover:text-blue-400 transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-slate-300 text-sm font-medium tracking-wide italic">
                  {project.type}
                </p>

                <p className="text-gray-400 text-base leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, idx) => (
                    <span key={idx} className="px-4 py-1.5 text-sm bg-gray-800/80 text-blue-400 rounded-full flex items-center gap-2 hover:bg-gray-700/80 transition-colors duration-300 font-medium">
                      <FaCode className="text-xs" />
                      {tech}
                    </span>
                  ))}
                </div>
                {(project.githubLink || project.liveLink) && (
                <div className="flex items-center justify-end gap-8 pt-6 border-t border-gray-800">
                  {project.githubLink && (
                  <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-3 group/link">
                    <FaGithub className="text-2xl group-hover/link:text-blue-400" />
                    <span className="text-sm font-medium">Code</span>
                  </a>
                  )}
                  {project.liveLink && (
                  <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-white transition-colors duration-300 flex items-center gap-3 group/link">
                    <FaExternalLinkAlt className="text-xl group-hover/link:text-blue-400" />
                    <span className="text-sm font-medium">Demo</span>
                  </a>
                  )}
                </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {more.length > 0 && (
          <section className="mt-20">
            <h2 className="text-2xl font-semibold text-white mb-6">More builds</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
              {more.map(project => (
                <li key={project.title} className="py-4 border-b border-gray-700/50">
                  <h3 className="text-lg font-medium text-white">{project.title}</h3>
                  <p className="text-gray-400 text-sm mt-1">{project.description}</p>
                  {project.githubLink && (
                    <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="text-blue-400 text-sm hover:underline">Code</a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}
