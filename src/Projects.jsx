import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import {
    FaCode,
    FaGithub,
    FaExternalLinkAlt,
    FaReact,
    FaNodeJs,
    FaDatabase,
    FaMobile,
    FaDesktop,
    FaServer,
    FaFilter,
    FaStar,
    FaEye,
    FaRocket
} from 'react-icons/fa';
import {
    SiMongodb,
    SiExpress,
    SiJavascript,
    SiTailwindcss,
    SiRedux,
    SiFirebase,
    SiSocketdotio,
    SiNextdotjs,
    SiTypescript
} from 'react-icons/si';

const Projects = () => {
    const [activeFilter, setActiveFilter] = useState('all');
    const [selectedProject, setSelectedProject] = useState(null);

    // Project categories
    const categories = [
        { id: 'all', name: 'All Projects', icon: FaRocket },
        { id: 'mern', name: 'MERN Stack', icon: FaCode },
        { id: 'frontend', name: 'Frontend', icon: FaDesktop },
        { id: 'fullstack', name: 'Full Stack', icon: FaServer },
        { id: 'mobile', name: 'Responsive', icon: FaMobile }
    ];

    // Projects data
    const projects = [
        {
            id: 1,
            title: "Learning Management System with AI Proctoring",
            client: "Young Minds Technology Service Private Limited",
            domain: "Web + AI",
            description: "Full-stack LMS with AI-based proctoring for online exams, facial recognition, and cheating detection.",
            longDescription: "Developed a full-fledged Learning Management System (LMS) using the MERN stack, enabling seamless course management, student registration, and real-time quizzes. Integrated AI-based proctoring using deep learning models (CNN, OpenCV, TensorFlow/Keras) to monitor students via webcam feeds, including facial recognition, eye movement tracking, and mobile phone detection. Created RESTful APIs for authentication, quizzes, results, and AI event logging. Frontend built with React.js and Tailwind CSS; backend using Node.js, Express.js, and MongoDB. Model training and tuning done in Google Colab.",
            image: "🎓",
            technologies: [
                { name: "React.js", icon: FaReact, color: "text-cyan-400" },
                { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
                { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
                { name: "Express.js", icon: SiExpress, color: "text-gray-300" },
                { name: "TensorFlow/Keras", icon: FaCode, color: "text-purple-400" },
                { name: "OpenCV", icon: FaCode, color: "text-yellow-400" }
            ],
            developmentTools: ["VS Code", "Postman", "GitHub", "Google Colab", "Docker"],
            teamSize: 2,
            role: "Full Stack Developer (MERN + AI Integration)",
            category: "fullstack",
            githubUrl: "https://github.com/purushotham/lms-project",
            liveUrl: "https://lms-purushotham.vercel.app",
            featured: true,
            status: "completed",
            highlights: [
                "AI-based proctoring for online exams",
                "Facial recognition & eye movement tracking",
                "Mobile phone detection",
                "Real-time quizzes & performance tracking",
                "Secure RESTful API integration",
                "Responsive frontend with React.js and Tailwind CSS",
            ]
        },
        {
            id: 2,
            title: "E-Commerce Platform",
            description: "A full-stack e-commerce solution with user authentication, product management, shopping cart, and payment integration.",
            longDescription: "A comprehensive e-commerce platform built with MERN stack featuring user authentication, product catalog, shopping cart, order management, and Stripe payment integration. Includes admin dashboard for product and order management.",
            image: "🛒",
            technologies: [
                { name: "React", icon: FaReact, color: "text-cyan-400" },
                { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
                { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
                { name: "Express", icon: SiExpress, color: "text-gray-300" },
            ],
            category: "mern",
            githubUrl: "https://github.com/purushotham/ecommerce-platform",
            liveUrl: "https://ecommerce-purushotham.vercel.app",
            featured: true,
            status: "completed",
            highlights: [
                "User Authentication & Authorization",
                "Product Search & Filtering",
                "Shopping Cart & Wishlist",
                "Payment Integration",
                "Admin Dashboard"
            ]
        },
        {
            id: 3,
            title: "Task Management App",
            description: "A collaborative task management application with real-time updates, drag-drop functionality, and team collaboration features.",
            longDescription: "A Kanban-style task management application with real-time collaboration features. Users can create boards, lists, and cards with drag-and-drop functionality. Includes real-time notifications and team management.",
            image: "📋",
            technologies: [
                { name: "React", icon: FaReact, color: "text-cyan-400" },
                { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
                { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
                { name: "Socket.io", icon: SiSocketdotio, color: "text-gray-300" },
                { name: "Tailwind", icon: SiTailwindcss, color: "text-blue-400" }
            ],
            category: "fullstack",
            githubUrl: "https://github.com/purushotham/task-manager",
            liveUrl: "https://taskmanager-purushotham.vercel.app",
            featured: true,
            status: "completed",
            highlights: [
                "Real-time Collaboration",
                "Drag & Drop Interface",
                "Team Management",
                "Progress Tracking",
                "Mobile Responsive"
            ]
        },
        {
            id: 4,
            title: "Social Media Dashboard",
            description: "A social media analytics dashboard with data visualization, user insights, and engagement metrics.",
            longDescription: "A comprehensive social media analytics dashboard that provides insights into user engagement, post performance, and audience demographics. Features interactive charts and real-time data updates.",
            image: "📊",
            technologies: [
                { name: "React", icon: FaReact, color: "text-cyan-400" },
                { name: "TypeScript", icon: SiTypescript, color: "text-blue-400" },
                { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
                { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
                { name: "Chart.js", icon: FaCode, color: "text-pink-400" }
            ],
            category: "mern",
            githubUrl: "https://github.com/purushotham/social-dashboard",
            liveUrl: "https://dashboard-purushotham.vercel.app",
            featured: false,
            status: "completed",
            highlights: [
                "Data Visualization",
                "Real-time Analytics",
                "User Insights",
                "Interactive Charts",
                "Export Reports"
            ]
        },
        {
            id: 5,
            title: "Chat Application",
            description: "Real-time chat application with multiple rooms, file sharing, and emoji reactions.",
            longDescription: "A real-time chat application supporting multiple chat rooms, file sharing, emoji reactions, and user presence indicators. Built with Socket.io for real-time communication.",
            image: "💬",
            technologies: [
                { name: "React", icon: FaReact, color: "text-cyan-400" },
                { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
                { name: "Socket.io", icon: SiSocketdotio, color: "text-gray-300" },
                { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
                { name: "JWT", icon: FaCode, color: "text-yellow-400" }
            ],
            category: "fullstack",
            githubUrl: "https://github.com/purushotham/chat-app",
            liveUrl: "https://chat-purushotham.vercel.app",
            featured: false,
            status: "completed",
            highlights: [
                "Real-time Messaging",
                "Multiple Chat Rooms",
                "File Sharing",
                "User Presence",
                "Message History"
            ]
        }, {
            id: 6,
            title: "Franchise Hub",
            description: "A centralized platform to manage franchises, track sales, and handle operations efficiently.",
            longDescription: "Franchise Hub is a full-stack web application built with the MERN stack. It allows franchise owners to manage outlets, track sales, inventory, and employee performance in real-time. The platform includes user authentication, role-based access control, reporting dashboards, and RESTful API integration. Frontend is developed with React.js and styled with Tailwind CSS, while backend uses Node.js, Express.js, and MongoDB. Real-time updates and notifications are implemented for efficient communication across franchises.",
            image: "🏢",
            technologies: [
                { name: "React.js", icon: FaReact, color: "text-cyan-400" },
                { name: "Node.js", icon: FaNodeJs, color: "text-green-500" },
                { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
                { name: "Express.js", icon: SiExpress, color: "text-gray-300" },
                { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-blue-400" }
            ],
            developmentTools: ["VS Code", "Postman", "GitHub", "Docker"],
            teamSize: 3,
            role: "Full Stack Developer (MERN)",
            category: "mern",
            githubUrl: "https://github.com/purushotham/franchise-hub",
            liveUrl: "https://franchise-hub.vercel.app",
            featured: true,
            status: "completed",
            highlights: [
                "Centralized franchise management",
                "Sales tracking & reporting dashboards",
                "Inventory & employee management",
                "Role-based access control",
                "Real-time notifications and updates",
                "Responsive design with React.js & Tailwind CSS"
            ]
        }

    ];

    // Filter projects based on category
    const filteredProjects = activeFilter === 'all'
        ? projects
        : projects.filter(project => project.category === activeFilter);

    // Animation variants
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

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5
            }
        }
    };

    const cardHoverVariants = {
        hover: {
            y: -10,
            scale: 1.02,
            transition: {
                duration: 0.3
            }
        }
    };

    const handleProjectClick = (project) => {
        setSelectedProject(project);
        toast.info(`Viewing ${project.title}`, {
            position: "top-right",
            autoClose: 2000,
        });
    };

    const closeModal = () => {
        setSelectedProject(null);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white py-12">
            {/* Animated Background */}
            <div className="absolute inset-0 overflow-hidden">
                {[...Array(15)].map((_, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 rounded-full"
                        initial={{
                            x: Math.random() * window.innerWidth,
                            y: Math.random() * window.innerHeight,
                        }}
                        animate={{
                            y: [0, -100, 0],
                            opacity: [0, 1, 0],
                        }}
                        transition={{
                            duration: Math.random() * 4 + 3,
                            repeat: Infinity,
                            delay: Math.random() * 2,
                        }}
                    />
                ))}
            </div>

            <div className="container mx-auto px-6 relative z-10">
                {/* Header Section */}
                <motion.div
                    className="text-center mb-16"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.h1
                        className="text-5xl md:text-6xl font-bold mb-6"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                    >
                        <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                            My Projects
                        </span>
                    </motion.h1>

                    <motion.p
                        className="text-xl text-gray-300 max-w-3xl mx-auto mb-8"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        Here are some of my recent projects that showcase my skills in MERN stack development,
                        frontend design, and full-stack applications.
                    </motion.p>

                    {/* Project Stats */}
                    <motion.div
                        className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto mb-12"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        {[
                            { number: projects.length, label: "Total Projects" },
                            { number: projects.filter(p => p.featured).length, label: "Featured" },
                            { number: projects.filter(p => p.category === 'mern').length, label: "MERN Stack" },
                            { number: "100%", label: "Completion Rate" }
                        ].map((stat, index) => (
                            <motion.div
                                key={index}
                                className="bg-gray-800/50 backdrop-blur-sm rounded-xl p-4 text-center border border-gray-700"
                                whileHover={{ scale: 1.05 }}
                            >
                                <div className="text-2xl font-bold text-cyan-400">{stat.number}</div>
                                <div className="text-gray-400 text-sm">{stat.label}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Filter Buttons */}
                <motion.div
                    className="flex flex-wrap justify-center gap-4 mb-12"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                >
                    {categories.map((category) => (
                        <motion.button
                            key={category.id}
                            onClick={() => setActiveFilter(category.id)}
                            className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all duration-300 ${activeFilter === category.id
                                ? 'bg-gradient-to-r from-cyan-500 to-purple-600 text-white'
                                : 'bg-gray-800/50 text-gray-300 hover:bg-gray-700/50 border border-gray-700'
                                }`}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <category.icon />
                            {category.name}
                        </motion.button>
                    ))}
                </motion.div>

                {/* Projects Grid */}
                <motion.div
                    className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {filteredProjects.map((project) => (
                        <motion.div
                            key={project.id}
                            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-700 group cursor-pointer"
                            variants={itemVariants}
                            whileHover="hover"
                            variants={cardHoverVariants}
                            onClick={() => handleProjectClick(project)}
                        >
                            {/* Project Header */}
                            <div className="p-6 border-b border-gray-700">
                                <div className="flex items-start justify-between mb-4">
                                    <div className="text-4xl mb-2">{project.image}</div>
                                    <div className="flex items-center gap-2">
                                        {project.featured && (
                                            <span className="flex items-center gap-1 bg-yellow-500/20 text-yellow-400 px-2 py-1 rounded-full text-xs">
                                                <FaStar className="text-xs" />
                                                Featured
                                            </span>
                                        )}
                                        <span className={`px-2 py-1 rounded-full text-xs ${project.status === 'completed'
                                            ? 'bg-green-500/20 text-green-400'
                                            : 'bg-blue-500/20 text-blue-400'
                                            }`}>
                                            {project.status}
                                        </span>
                                    </div>
                                </div>

                                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-cyan-400 transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-gray-400 text-sm leading-relaxed">
                                    {project.description}
                                </p>
                            </div>

                            {/* Technologies */}
                            <div className="p-6 border-b border-gray-700">
                                <div className="flex flex-wrap gap-2">
                                    {project.technologies.slice(0, 4).map((tech, index) => (
                                        <span
                                            key={index}
                                            className={`flex items-center gap-1 ${tech.color} bg-gray-700/50 px-3 py-1 rounded-full text-xs`}
                                        >
                                            <tech.icon className="text-xs" />
                                            {tech.name}
                                        </span>
                                    ))}
                                    {project.technologies.length > 4 && (
                                        <span className="text-gray-400 bg-gray-700/50 px-3 py-1 rounded-full text-xs">
                                            +{project.technologies.length - 4} more
                                        </span>
                                    )}
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="p-6">
                                <div className="flex justify-between items-center">
                                    <motion.a
                                        href={project.githubUrl}
                                        onClick={(e) => e.stopPropagation()}
                                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <FaGithub />
                                        <span className="text-sm">Code</span>
                                    </motion.a>

                                    <motion.a
                                        href={project.liveUrl}
                                        onClick={(e) => e.stopPropagation()}
                                        className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-full transition-colors"
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                    >
                                        <FaExternalLinkAlt className="text-xs" />
                                        <span className="text-sm">Live Demo</span>
                                    </motion.a>
                                </div>
                            </div>

                            {/* Hover Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-6">
                                <div className="flex items-center gap-2 text-white">
                                    <FaEye />
                                    <span className="text-sm">Click to view details</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Call to Action */}
                <motion.div
                    className="text-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 1 }}
                >
                    <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-2xl p-8 border border-cyan-500/20 max-w-2xl mx-auto">
                        <h3 className="text-2xl font-bold text-white mb-4">
                            Interested in Working Together?
                        </h3>
                        <p className="text-gray-300 mb-6">
                            I'm always open to discussing new projects and opportunities. Let's bring your ideas to life!
                        </p>
                        <motion.button
                            className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold"
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 0 20px rgba(6, 182, 212, 0.5)"
                            }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Start a Project
                        </motion.button>
                    </div>
                </motion.div>
            </div>

            {/* Project Detail Modal */}
            {selectedProject && (
                <motion.div
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-6 z-50"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onClick={closeModal}
                >
                    <motion.div
                        className="bg-gray-800 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className="p-8">
                            {/* Modal Header */}
                            <div className="flex justify-between items-start mb-6">
                                <div>
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="text-4xl">{selectedProject.image}</div>
                                        <div>
                                            <h2 className="text-3xl font-bold text-white">{selectedProject.title}</h2>
                                            <div className="flex items-center gap-2 mt-2">
                                                {selectedProject.featured && (
                                                    <span className="flex items-center gap-1 bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full text-sm">
                                                        <FaStar />
                                                        Featured Project
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <button
                                    onClick={closeModal}
                                    className="text-gray-400 hover:text-white text-2xl"
                                >
                                    ×
                                </button>
                            </div>

                            {/* Project Details */}
                            <div className="grid md:grid-cols-2 gap-8">
                                <div>
                                    <h3 className="text-xl font-bold text-cyan-400 mb-4">Project Overview</h3>
                                    <p className="text-gray-300 leading-relaxed mb-6">
                                        {selectedProject.longDescription}
                                    </p>

                                    <h4 className="text-lg font-bold text-white mb-3">Key Features</h4>
                                    <ul className="space-y-2 mb-6">
                                        {selectedProject.highlights.map((highlight, index) => (
                                            <li key={index} className="flex items-center gap-2 text-gray-300">
                                                <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                                                {highlight}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="text-xl font-bold text-cyan-400 mb-4">Technologies Used</h3>
                                    <div className="grid grid-cols-2 gap-3 mb-6">
                                        {selectedProject.technologies.map((tech, index) => (
                                            <div key={index} className="flex items-center gap-2 bg-gray-700/50 rounded-lg p-3">
                                                <tech.icon className={`text-xl ${tech.color}`} />
                                                <span className="text-white">{tech.name}</span>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex gap-4">
                                        <motion.a
                                            href={selectedProject.githubUrl}
                                            className="flex items-center gap-2 bg-gray-700 hover:bg-gray-600 text-white px-6 py-3 rounded-full flex-1 justify-center transition-colors"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <FaGithub />
                                            View Code
                                        </motion.a>
                                        <motion.a
                                            href={selectedProject.liveUrl}
                                            className="flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-6 py-3 rounded-full flex-1 justify-center transition-colors"
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                        >
                                            <FaExternalLinkAlt />
                                            Live Demo
                                        </motion.a>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}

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

            {/* Background Gradient Orbs */}
            <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse -z-10"></div>
            <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-1000 -z-10"></div>
        </div>
    );
};

export default Projects;