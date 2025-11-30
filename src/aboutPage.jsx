import React from 'react';
import { motion } from 'framer-motion';
import {
    FaUser,
    FaCode,
    FaGraduationCap,
    FaAward,
    FaTools,
    FaHeart,
    FaRocket,
    FaLightbulb,
    FaHandshake,
    FaClock,
    FaServer,
    FaDatabase,
    FaCloud
} from 'react-icons/fa';
import {
    SiReact,
    SiNodedotjs,
    SiMongodb,
    SiExpress,
    SiJavascript,
    SiTailwindcss,
    SiRedux,
    SiGit,
    SiFirebase
} from 'react-icons/si';
import myimage from "../public/my-image.jpg"

const About = () => {
    // Personal Information
    const personalInfo = {
        name: "Maipati Purushotham",
        title: "Full Stack MERN Developer",
        experience: "1.5+ Years",
        location: "Sri-Kalahasthi",
        email: "purushothammaipati1125@email.com",
        phone: "+91 8106917936",
        bio: "I'm a passionate Full Stack Developer specializing in the MERN stack, dedicated to creating innovative web solutions that make a difference. With a strong foundation in computer science and continuous learning, I thrive on turning complex problems into elegant, user-friendly applications.",
        mission: "To create digital experiences that are not only functional but also delightful, while continuously evolving with emerging technologies and best practices in web development."
    };

    // Skills with categories
    const skills = {
        frontend: [
            { name: "React.js", icon: SiReact, color: "text-cyan-400" },
            { name: "JavaScript", icon: SiJavascript, color: "text-yellow-400" },
            { name: "Tailwind CSS", icon: SiTailwindcss, color: "text-blue-400" },
            { name: "Redux", icon: SiRedux, color: "text-purple-400" },
            { name: "HTML5/CSS3", icon: FaCode, color: "text-orange-400" }
        ],
        backend: [
            { name: "Node.js", icon: SiNodedotjs, color: "text-green-500" },
            { name: "Express.js", icon: SiExpress, color: "text-gray-300" },
            { name: "MongoDB", icon: SiMongodb, color: "text-green-400" },
            { name: "RESTful APIs", icon: FaServer, color: "text-blue-300" },
            { name: "Firebase", icon: SiFirebase, color: "text-yellow-300" }
        ],
        tools: [
            { name: "Git & GitHub", icon: SiGit, color: "text-red-400" },
            { name: "VS Code", icon: FaCode, color: "text-blue-400" },
            { name: "Postman", icon: FaCloud, color: "text-orange-400" },
            { name: "MongoDB Atlas", icon: FaDatabase, color: "text-green-300" }
        ]
    };

    // Experience Timeline
    const experience = [
        {
            year: "Feb-2025 to Present",
            role: "Full Stack Developer",
            company: "Young Minds Technology Solutions Pvt Ltd",
            description:
                "Developing and maintaining full-stack web applications using the MERN stack, implementing scalable and responsive UI, integrating APIs, and collaborating with cross-functional teams to deliver high-quality solutions.",
            icon: FaRocket,
        },
        {
            year: "Nov-2024 to Jan-2025",
            role: "Full Stack Trainee Developer",
            company: "Infomaze Elite Pvt Ltd",
            description:
                "Assisted in building dynamic user interfaces using React.js, optimized application performance, and supported backend development while working closely with UX/UI designers and senior developers.",
            icon: FaCode,
        },
        {
            year: "Mar-2024 to Sep-2024",
            role: "Junior Web Developer",
            company: "Immensphere IT Solutions",
            description:
                "Gained hands-on experience in web development, contributed to real-world client projects, implemented industry best practices, and strengthened foundational skills in front-end and backend technologies.",
            icon: FaGraduationCap,
        },
    ];


    // Education
    const education = [
        {
            degree: "Bachelor of Technology in Mechanical Engineering",
            institution: "PITM College, JNTUK University",
            year: "2019 - 2023",
            grade: "7.3 / 10 CGPA",
            achievements: [
                "Completed major project on applied mechanical systems",
                "Actively participated in technical events and workshops",
                "Developed interest in web development and started exploring MERN stack projects"
            ],
            icon: FaGraduationCap,
        },

        {
            degree: "Intermediate Education (MPC)",
            institution: "MJM Junior College, AP State Board",
            year: "2017 - 2019",
            grade: "73%",
            achievements: [
                "Participated in science exhibitions and academic activities",
                "Developed curiosity in web development and programming fundamentals"
            ],
            icon: FaUser,
        },

        {
            degree: "MERN Stack Development Certification",
            institution: "JSpiders Training Institute",
            year: "2024",
            grade: "Completed",
            achievements: [
                "Learned MERN stack from scratch and built multiple full-stack projects",
                "Developed applications using MongoDB, Express.js, React.js, and Node.js",
                "Worked on REST APIs, authentication, and responsive UI development"
            ],
            icon: FaCode,
        }
    ];


    // Personal Qualities
    const qualities = [
        {
            icon: FaLightbulb,
            title: "Problem Solver",
            description: "Analytical thinker who enjoys tackling complex challenges",
            color: "text-yellow-400"
        },
        {
            icon: FaHandshake,
            title: "Team Player",
            description: "Excellent collaborator and communicator in team environments",
            color: "text-green-400"
        },
        {
            icon: FaClock,
            title: "Punctual",
            description: "Committed to meeting deadlines and delivering quality work",
            color: "text-blue-400"
        },
        {
            icon: FaHeart,
            title: "Passionate",
            description: "Genuine love for coding and continuous learning",
            color: "text-red-400"
        }
    ];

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

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white py-12">
            {/* Animated Background Elements */}
            <div className="absolute inset-0 overflow-hidden">
                <div className="absolute top-20 left-10 w-4 h-4 bg-cyan-400 rounded-full opacity-20 animate-pulse"></div>
                <div className="absolute top-40 right-20 w-6 h-6 bg-purple-500 rounded-full opacity-30 animate-pulse delay-75"></div>
                <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-green-400 rounded-full opacity-25 animate-pulse delay-150"></div>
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
                            About Me
                        </span>
                    </motion.h1>

                    <motion.div
                        className="max-w-3xl mx-auto"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                    >
                        <div className="flex flex-col md:flex-row items-center justify-center gap-8 mb-8">
                            {/* Profile Image */}
                            <motion.div
                                className="relative"
                                whileHover={{ scale: 1.05 }}
                                transition={{ type: "spring", stiffness: 300 }}
                            >
                                <div className="w-48 h-48 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 p-2">
                                    <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center border-4 border-gray-900 overflow-hidden">
                                        <img
                                            src={myimage}
                                            alt="Maipati_image"
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                </div>
                                <div className="absolute -bottom-2 -right-2 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                                    Available
                                </div>
                            </motion.div>

                            {/* Basic Info */}
                            <div className="text-center md:text-left">
                                <h2 className="text-3xl font-bold text-white mb-2">{personalInfo.name}</h2>
                                <p className="text-xl text-cyan-400 mb-3">{personalInfo.title}</p>
                                <div className="flex flex-wrap gap-4 justify-center md:justify-start text-gray-300">
                                    <span>📍 {personalInfo.location}</span>
                                    <span>📧 {personalInfo.email}</span>
                                    <span>📱 {personalInfo.phone}</span>
                                </div>
                                <div className="mt-4 bg-gradient-to-r from-green-500 to-blue-500 text-white px-4 py-2 rounded-full inline-block">
                                    ⚡ {personalInfo.experience} Experience
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Bio Section */}
                <motion.section
                    className="mb-20"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <div className="max-w-4xl mx-auto">
                        <motion.div
                            className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-8 border border-gray-700"
                            variants={itemVariants}
                        >
                            <h3 className="text-2xl font-bold text-cyan-400 mb-4 flex items-center gap-2">
                                <FaUser className="text-cyan-400" />
                                My Story
                            </h3>
                            <p className="text-gray-300 text-lg leading-relaxed mb-6">
                                {personalInfo.bio}
                            </p>
                            <div className="bg-gray-900/50 rounded-lg p-6 border-l-4 border-cyan-400">
                                <h4 className="text-xl font-semibold text-white mb-2">My Mission</h4>
                                <p className="text-gray-300 italic">{personalInfo.mission}</p>
                            </div>
                        </motion.div>
                    </div>
                </motion.section>

                {/* Skills Section */}
                <motion.section
                    className="mb-20"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.h2
                        className="text-4xl font-bold text-center mb-12"
                        variants={itemVariants}
                    >
                        <span className="bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">
                            Technical Skills
                        </span>
                    </motion.h2>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {Object.entries(skills).map(([category, skillList]) => (
                            <motion.div
                                key={category}
                                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700"
                                variants={itemVariants}
                                whileHover="hover"
                                variants={cardHoverVariants}
                            >
                                <h3 className="text-xl font-bold text-white mb-6 capitalize flex items-center gap-2">
                                    <FaTools className="text-cyan-400" />
                                    {category}
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    {skillList.map((skill, index) => (
                                        <motion.div
                                            key={skill.name}
                                            className="flex flex-col items-center justify-center p-4 bg-gray-900/50 rounded-xl border border-gray-700 hover:border-cyan-500/30 transition-all duration-300"
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: index * 0.1 }}
                                            whileHover={{
                                                scale: 1.05,
                                                backgroundColor: "rgba(17, 24, 39, 0.8)"
                                            }}
                                        >
                                            <skill.icon className={`text-4xl mb-2 ${skill.color}`} />
                                            <span className="text-gray-300 text-sm font-medium text-center">
                                                {skill.name}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* Experience Timeline */}
                <motion.section
                    className="mb-20"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.h2
                        className="text-4xl font-bold text-center mb-12"
                        variants={itemVariants}
                    >
                        <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Experience
                        </span>
                    </motion.h2>

                    <div className="max-w-4xl mx-auto">
                        {experience.map((exp, index) => (
                            <motion.div
                                key={index}
                                className="flex gap-6 mb-8"
                                variants={itemVariants}
                                whileHover="hover"
                                variants={cardHoverVariants}
                            >
                                <div className="flex flex-col items-center">
                                    <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full flex items-center justify-center">
                                        <exp.icon className="text-white text-lg" />
                                    </div>
                                    {index !== experience.length - 1 && (
                                        <div className="w-1 h-full bg-gradient-to-b from-cyan-500 to-purple-500 mt-2"></div>
                                    )}
                                </div>
                                <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 flex-1">
                                    <div className="flex flex-col md:flex-row md:justify-between md:items-start mb-3">
                                        <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                                        <span className="text-cyan-400 font-semibold">{exp.year}</span>
                                    </div>
                                    <p className="text-cyan-300 mb-3">{exp.company}</p>
                                    <p className="text-gray-300">{exp.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* Education Section */}
                <motion.section
                    className="mb-20"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.h2
                        className="text-4xl font-bold text-center mb-12"
                        variants={itemVariants}
                    >
                        <span className="bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
                            Education
                        </span>
                    </motion.h2>

                    <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {education.map((edu, index) => (
                            <motion.div
                                key={index}
                                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 relative overflow-hidden"
                                variants={itemVariants}
                                whileHover="hover"
                                variants={cardHoverVariants}
                            >
                                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-l from-cyan-500 to-purple-600 opacity-10 rounded-full -translate-y-8 translate-x-8"></div>
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="w-14 h-14 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
                                        <edu.icon className="text-white text-xl" />
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold text-white mb-1">{edu.degree}</h3>
                                        <p className="text-cyan-300 text-sm">{edu.institution}</p>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <p className="text-gray-400 text-sm">{edu.year}</p>
                                    <p className="text-green-400 font-semibold">{edu.grade}</p>
                                    <div className="mt-3">
                                        {edu.achievements.map((achievement, idx) => (
                                            <span
                                                key={idx}
                                                className="inline-block bg-gray-700 text-cyan-300 text-xs px-2 py-1 rounded mr-2 mb-2"
                                            >
                                                {achievement}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* Personal Qualities */}
                <motion.section
                    className="mb-20"
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <motion.h2
                        className="text-4xl font-bold text-center mb-12"
                        variants={itemVariants}
                    >
                        <span className="bg-gradient-to-r from-pink-400 to-red-400 bg-clip-text text-transparent">
                            Personal Qualities
                        </span>
                    </motion.h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        {qualities.map((quality, index) => (
                            <motion.div
                                key={index}
                                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 text-center"
                                variants={itemVariants}
                                whileHover={{
                                    scale: 1.05,
                                    backgroundColor: "rgba(31, 41, 55, 0.8)"
                                }}
                            >
                                <div className={`w-16 h-16 bg-gradient-to-r from-cyan-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4`}>
                                    <quality.icon className="text-white text-2xl" />
                                </div>
                                <h3 className="text-xl font-bold text-white mb-2">{quality.title}</h3>
                                <p className="text-gray-300 text-sm">{quality.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.section>

                {/* Call to Action */}
                <motion.section
                    className="text-center"
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                >
                    <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-2xl p-8 border border-cyan-500/20 max-w-2xl mx-auto">
                        <h3 className="text-2xl font-bold text-white mb-4">
                            Let's Build Something Amazing Together!
                        </h3>
                        <p className="text-gray-300 mb-6">
                            I'm always open to discussing new opportunities and interesting projects.
                        </p>
                        <motion.button
                            className="bg-gradient-to-r from-cyan-500 to-purple-600 text-white px-8 py-3 rounded-full font-semibold"
                            whileHover={{
                                scale: 1.05,
                                boxShadow: "0 0 20px rgba(6, 182, 212, 0.5)"
                            }}
                            whileTap={{ scale: 0.95 }}
                        >
                            Get In Touch
                        </motion.button>
                    </div>
                </motion.section>
            </div>

            {/* Background Gradient Orbs */}
            <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse -z-10"></div>
            <div className="fixed bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-1000 -z-10"></div>
        </div>
    );
};

export default About;