import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import emailjs from '@emailjs/browser';
import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaGithub,
  FaLinkedin,
  FaTwitter,
  FaPaperPlane,
  FaDownload,
  FaUser,
  FaWhatsapp,
  FaInstagram
} from 'react-icons/fa';

// Responsive Contact component (single-file). Requires Tailwind CSS & framer-motion.
const Contact = () => {
  const [formData, setFormData] = useState({ from_name: '', from_email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef();

  const contactInfo = {
    name: "Maipati Purushotham",
    title: "Full Stack MERN Developer",
    email: "purushothammaipati1125@gmail.com",
    phone: "+91 8106917936",
    location: "Sri-Kalahasthi, Andhra Pradesh, India",
    availability: "Available for new projects",
  };

  const socialLinks = [
    { platform: "GitHub", username: "@purushotham", url: "https://github.com/purnashp", icon: FaGithub, color: "text-gray-300", bgColor: "bg-gray-700", hoverColor: "hover:bg-gray-600" },
    { platform: "LinkedIn", username: "@purushotham", url: "https://www.linkedin.com/in/maipati-purushotham-696410252/", icon: FaLinkedin, color: "text-blue-400", bgColor: "bg-blue-500/20", hoverColor: "hover:bg-blue-500/30" },
    { platform: "Twitter", username: "@purushotham", url: "https://x.com/imsivaputra", icon: FaTwitter, color: "text-cyan-400", bgColor: "bg-cyan-500/20", hoverColor: "hover:bg-cyan-500/30" },
    { platform: "Instagram", username: "@purushotham", url: "https://www.instagram.com/imsivaputra/", icon: FaInstagram, color: "text-pink-400", bgColor: "bg-pink-500/20", hoverColor: "hover:bg-pink-500/30" }
  ];

  const contactMethods = [
    { icon: FaEnvelope, title: "Email Me", value: contactInfo.email, action: "mailto:" + contactInfo.email, description: "Send me an email directly", color: "text-red-400", bgColor: "bg-red-500/20" },
    { icon: FaWhatsapp, title: "WhatsApp", value: contactInfo.phone, action: "https://wa.me/" + contactInfo.phone.replace(/\D/g, ''), description: "Message me on WhatsApp", color: "text-green-400", bgColor: "bg-green-500/20" },
    { icon: FaPhone, title: "Call Me", value: contactInfo.phone, action: "tel:" + contactInfo.phone.replace(/\s+/g, ''), description: "Give me a call", color: "text-blue-400", bgColor: "bg-blue-500/20" }
  ];

  const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { delayChildren: 0.3, staggerChildren: 0.2 } } };
  const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { duration: 0.5 } } };
  const formVariants = { hidden: { x: 50, opacity: 0 }, visible: { x: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } } };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const SERVICE_ID = 'service_x86ub9l';
    const TEMPLATE_ID = 'template_4uaj5mj';
    const PUBLIC_KEY = 'tI9qbDPLFQ0svTL_p';

    try {
      const result = await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY);
      if (result?.text === 'OK' || result.status === 200) {
        toast.success("🎉 Message sent — thanks! I'll reply soon.");
        setFormData({ from_name: '', from_email: '', subject: '', message: '' });
      } else {
        console.warn('EmailJS unexpected response:', result);
        toast.info('Message submitted (unexpected response). Check console for details.');
      }
    } catch (err) {
      console.error('EmailJS sendForm error:', err);
      if (err && err.status) {
        toast.error(`Failed to send (${err.status}): ${err.text || 'See console for details'}`);
        if (err.status === 400 && String(err.text || '').toLowerCase().includes('template id not found')) {
          toast.info('Template ID not found — verify TEMPLATE_ID in your code matches EmailJS dashboard.');
        }
      } else {
        toast.error('Failed to send message. Please try again later.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 text-white py-8">
      {/* Decorative animated dots — hidden on small screens for performance */}
      <div className="hidden md:block absolute inset-0 overflow-hidden -z-20" aria-hidden>
        {[...Array(10)].map((_, i) => (
          <motion.span
            key={i}
            className="absolute w-1.5 h-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-purple-500"
            initial={{ x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 800), y: Math.random() * (typeof window !== 'undefined' ? window.innerHeight : 600) }}
            animate={{ y: [0, -60, 0], opacity: [0, 1, 0] }}
            transition={{ duration: Math.random() * 3 + 2, repeat: Infinity, delay: Math.random() * 2 }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div className="text-center mb-8 sm:mb-12" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
          <motion.h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">Get In Touch</span>
          </motion.h1>
          <motion.p className="text-sm sm:text-base text-gray-300 max-w-3xl mx-auto">Let's discuss your next project, collaborate on something amazing, or just have a chat about technology.</motion.p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Left column: contact cards */}
          <motion.aside variants={containerVariants} initial="hidden" animate="visible" className="space-y-6">
            <motion.div variants={itemVariants} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <div className="text-center mb-4">
                <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-3 rounded-full bg-gradient-to-r from-cyan-500 to-purple-600 p-1">
                  <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center text-white font-bold">MP</div>
                </div>
                <h2 className="text-xl sm:text-2xl font-bold">{contactInfo.name}</h2>
                <p className="text-cyan-400 text-sm sm:text-base">{contactInfo.title}</p>
                <div className="mt-2 bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs sm:text-sm inline-block">{contactInfo.availability}</div>
              </div>

              <div className="space-y-3">
                <motion.button whileHover={{ x: 6 }} onClick={() => window.open(`mailto:${contactInfo.email}`, '_blank')} className="flex items-center gap-3 w-full p-3 rounded-lg bg-gray-700/50 border border-gray-600">
                  <div className="w-10 h-10 bg-red-500/20 rounded-full flex items-center justify-center"><FaEnvelope className="text-red-400" /></div>
                  <div className="text-left text-sm">
                    <p className="text-gray-400">Email</p>
                    <p className="text-white font-semibold text-sm sm:text-base">{contactInfo.email}</p>
                  </div>
                </motion.button>

                <motion.button whileHover={{ x: 6 }} onClick={() => window.open(`tel:${contactInfo.phone.replace(/\s+/g, '')}`, '_blank')} className="flex items-center gap-3 w-full p-3 rounded-lg bg-gray-700/50 border border-gray-600">
                  <div className="w-10 h-10 bg-blue-500/20 rounded-full flex items-center justify-center"><FaPhone className="text-blue-400" /></div>
                  <div className="text-left text-sm">
                    <p className="text-gray-400">Phone</p>
                    <p className="text-white font-semibold text-sm sm:text-base">{contactInfo.phone}</p>
                  </div>
                </motion.button>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-gray-700/50 border border-gray-600">
                  <div className="w-10 h-10 bg-green-500/20 rounded-full flex items-center justify-center"><FaMapMarkerAlt className="text-green-400" /></div>
                  <div className="text-left text-sm">
                    <p className="text-gray-400">Location</p>
                    <p className="text-white font-semibold text-sm sm:text-base">{contactInfo.location}</p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-lg font-bold text-cyan-400 mb-4 flex items-center gap-2"><FaPaperPlane />Quick Connect</h3>
              <div className="space-y-3">
                {contactMethods.map((method, idx) => (
                  <motion.a key={idx} href={method.action} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.02 }} className={`flex items-center gap-3 p-3 rounded-lg ${method.bgColor} border border-gray-600`}>
                    <method.icon className={`text-2xl ${method.color}`} />
                    <div className="text-left">
                      <p className="text-white font-semibold text-sm">{method.title}</p>
                      <p className="text-gray-400 text-xs sm:text-sm">{method.description}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700">
              <h3 className="text-lg font-bold text-purple-400 mb-4">Follow Me</h3>
              <div className="grid grid-cols-2 sm:grid-cols-2 gap-3">
                {socialLinks.map((social, i) => (
                  <motion.a key={i} href={social.url} target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.03 }} className={`flex items-center gap-3 p-3 rounded-lg ${social.bgColor} ${social.hoverColor} border border-gray-600`}>
                    <social.icon className={`text-xl ${social.color}`} />
                    <div className="text-left">
                      <p className="text-white text-sm font-semibold">{social.platform}</p>
                      <p className="text-gray-400 text-xs">{social.username}</p>
                    </div>
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.aside>

          {/* Right column: form */}
          <motion.section variants={formVariants} initial="hidden" animate="visible" className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700 lg:sticky lg:top-8">
            <h2 className="text-2xl sm:text-3xl font-bold mb-1">Send a Message</h2>
            <p className="text-gray-400 mb-6 text-sm sm:text-base">Fill out the form below and I'll get back to you as soon as possible.</p>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
              <input type="hidden" name="to_email" value={contactInfo.email} />

              <div>
                <label htmlFor="from_name" className="block text-sm text-gray-300 mb-1">Full Name *</label>
                <div className="relative">
                  <input id="from_name" name="from_name" value={formData.from_name} onChange={handleInputChange} required className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400" placeholder="Enter your full name" />
                  <FaUser className="absolute right-3 top-2 text-gray-400" />
                </div>
              </div>

              <div>
                <label htmlFor="from_email" className="block text-sm text-gray-300 mb-1">Email Address *</label>
                <div className="relative">
                  <input id="from_email" name="from_email" type="email" value={formData.from_email} onChange={handleInputChange} required className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400" placeholder="Enter your email address" />
                  <FaEnvelope className="absolute right-3 top-2 text-gray-400" />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm text-gray-300 mb-1">Subject *</label>
                <input id="subject" name="subject" value={formData.subject} onChange={handleInputChange} required className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400" placeholder="What's this about?" />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm text-gray-300 mb-1">Message *</label>
                <textarea id="message" name="message" value={formData.message} onChange={handleInputChange} required rows={6} className="w-full px-3 py-2 bg-gray-700/50 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 resize-none" placeholder="Tell me about your project or inquiry..." />
              </div>

              <button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white py-3 rounded-md font-semibold flex items-center justify-center gap-2 disabled:opacity-50">
                {isSubmitting ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <FaPaperPlane />
                    Send Message
                  </>
                )}
              </button>

              <div className="text-center mt-2">
                <p className="text-gray-400 text-sm mb-2">Or download my resume</p>
                <a href="/resume.pdf" download className="inline-flex items-center gap-2 border-2 border-cyan-400 text-cyan-400 px-4 py-2 rounded-md font-semibold hover:bg-cyan-400 hover:text-white"> <FaDownload /> Download CV</a>
              </div>
            </form>
          </motion.section>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={5000} hideProgressBar={false} newestOnTop={false} closeOnClick rtl={false} pauseOnFocusLoss draggable pauseOnHover theme="dark" />

      {/* Soft blurred backgrounds — reduced on small screens */}
      <div className="hidden lg:block fixed top-16 left-8 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl animate-pulse -z-30" aria-hidden />
      <div className="hidden lg:block fixed bottom-16 right-8 w-72 h-72 bg-cyan-500/5 rounded-full blur-3xl animate-pulse delay-1000 -z-30" aria-hidden />
    </div>
  );
};

export default Contact;
