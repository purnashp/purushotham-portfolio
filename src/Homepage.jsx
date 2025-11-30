import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import video from "../public/10130349-hd_1920_1080_30fps.mp4"
import resume from "../public/Purushotham2024.pdf-1-1.pdf"

import {
  FaCode,
  FaReact,
  FaNodeJs,
  FaDatabase,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaArrowDown,
  FaRocket,
  FaGraduationCap,
  FaUser,
  FaTools,
  FaAward,
  FaLaptopCode
} from 'react-icons/fa';
import { SiMongodb, SiExpress, SiJavascript, SiTailwindcss, SiRedux, SiGit } from 'react-icons/si';

const Homepage = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    setIsVisible(true);
    toast.success('🚀 Welcome to My Portfolio!', {
      position: "top-right",
      autoClose: 3000,
    });
  }, []);

  // Personal Information
  const personalInfo = {
    name: "Maipati Purushotham",
    title: "Full Stack MERN Developer",
    location: "Sri-kalahasthi",
    email: "purushothammaipati1125@email.com",
    phone: "+91 8106917936",
    about: "I’m a passionate Full Stack Developer specializing in the MERN stack, with a year of hands-on experience building dynamic and responsive web applications. I thrive on transforming complex problems into clean, intuitive solutions that delight users. Curious and driven, I constantly explore new technologies to enhance my skills and deliver high-quality, efficient code. I enjoy collaborating with teams, tackling challenges, and turning innovative ideas into functional, visually engaging applications."
  };

  // Animation variants
  const floatAnimation = {
    initial: { y: 0 },
    animate: {
      y: [-10, 10, -10],
      transition: {
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut"
      }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };

  const techIcons = [
    { icon: FaReact, name: 'React', color: 'text-cyan-400' },
    { icon: FaNodeJs, name: 'Node.js', color: 'text-green-500' },
    { icon: SiJavascript, name: 'JavaScript', color: 'text-yellow-400' },
    { icon: SiExpress, name: 'Express', color: 'text-gray-300' },
    { icon: SiMongodb, name: 'MongoDB', color: 'text-green-400' },
  ];

  return (
    <div className="min-h-screen text-white overflow-hidden relative"> {/* Removed gradient background as fallback */}
      {/* Background Video */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="fixed inset-0 w-full h-full object-cover -z-10"
        src={video}
      />

      {/* Dark Overlay + Reduced Brightness */}
      <div className="fixed inset-0 bg-black/60 -z-10" /> {/* Adjust opacity (50-70%) as needed */}

      {/* Optional subtle gradient on top of video */}
      <div className="fixed inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 -z-10" />

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden z-1">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
            initial={{
              x: Math.random() * window.innerWidth,
              y: Math.random() * window.innerHeight,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 relative z-10">
        {/* Hero Section */}
        <motion.section
          className="min-h-screen flex items-center justify-center text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="max-w-4xl mx-auto">
            {/* Profile Image Placeholder */}
            <motion.div
              className="w-32 h-32 mx-auto mb-8 rounded-full"
              whileHover={{ scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
            </motion.div>

            {/* Name and Title */}
            <motion.h1
              className="text-4xl md:text-6xl font-bold mb-4"
              variants={textVariants}
            >
              <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                {personalInfo.name}
              </span>
            </motion.h1>

            <motion.p
              className="text-xl md:text-2xl text-gray-300 mb-6"
              variants={textVariants}
            >
              <span className="bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 bg-clip-text text-transparent font-semibold">
                {personalInfo.title}
              </span>
            </motion.p>

            {/* About Me */}
            <motion.p
              className="text-lg text-gray-400 mb-8 max-w-3xl mx-auto leading-relaxed"
              variants={textVariants}
            >
              {personalInfo.about}
            </motion.p>

            {/* Contact Info */}
            <motion.div
              className="flex flex-wrap justify-center gap-6 mb-8 text-gray-300"
              variants={containerVariants}
            >
              <motion.div
                className="flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
              >
                <span>📍 {personalInfo.location}</span>
              </motion.div>
              <motion.div
                className="flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
              >
                <span>📧 {personalInfo.email}</span>
              </motion.div>
              <motion.div
                className="flex items-center space-x-2"
                whileHover={{ scale: 1.05 }}
              >
                <span>📱 {personalInfo.phone}</span>
              </motion.div>
            </motion.div>

            {/* Tech Icons Grid */}
            <motion.div
              className="grid grid-cols-3 md:grid-cols-5 gap-6 mb-12 max-w-2xl mx-auto"
              variants={containerVariants}
            >
              {techIcons.map((tech, index) => (
                <motion.div
                  key={tech.name}
                  className="flex flex-col items-center"
                  variants={textVariants}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                >
                  <tech.icon className={`text-4xl ${tech.color} mb-2`} />
                  <span className="text-sm text-gray-400">{tech.name}</span>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
              variants={containerVariants}
            >
              <motion.a
              href="#project"
                className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-4 rounded-full font-semibold flex items-center space-x-2"
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 20px rgba(6, 182, 212, 0.5)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <FaRocket />
                <span>View My Projects</span>
              </motion.a>

              <motion.a
                href={resume}
                download="Purushotham2024.pdf"
                className="border-2 border-cyan-400 text-cyan-400 px-8 py-4 rounded-full font-semibold flex items-center space-x-2"
                whileHover={{
                  scale: 1.05,
                  backgroundColor: "rgba(6, 182, 212, 0.1)"
                }}
                whileTap={{ scale: 0.95 }}
              >
                <span>Download CV</span>
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              className="flex justify-center space-x-6 mb-12"
              variants={containerVariants}
            >
              {[
                {
                  icon: FaGithub,
                  color: 'text-gray-300',
                  hover: 'text-white',
                  label: 'GitHub',
                  link: 'https://github.com/purnashp'
                },
                {
                  icon: FaLinkedin,
                  color: 'text-blue-400',
                  hover: 'text-blue-300',
                  label: 'LinkedIn',
                  link: 'https://www.linkedin.com/in/maipati-purushotham-696410252/'
                },
                {
                  icon: FaTwitter,
                  color: 'text-cyan-400',
                  hover: 'text-cyan-300',
                  label: 'Twitter',
                  link: 'https://x.com/imsivaputra'
                }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${social.color} transition-colors duration-300 hover:${social.hover} flex flex-col items-center group`}
                  whileHover={{ scale: 1.1, y: -3 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <div className="p-2 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10 group-hover:border-white/20">
                    <social.icon className="text-lg" />
                  </div>
                  <span className="text-xs text-gray-400 mt-1 group-hover:text-white">{social.label}</span>
                </motion.a>
              ))}
            </motion.div>

            {/* Scroll Indicator */}
            <motion.div
              className="flex flex-col items-center"
              variants={floatAnimation}
              initial="initial"
              animate="animate"
            >
              <span className="text-gray-400 mb-2">Scroll to see more</span>
              <FaArrowDown className="text-cyan-400 text-xl" />
            </motion.div>
          </div>
        </motion.section>
      </div>

      {/* Toast Container */}
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />

      {/* Animated Gradient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse z-1"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse delay-1000 z-1"></div>
    </div>
  );
};

export default Homepage;