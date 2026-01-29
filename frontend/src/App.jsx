import React, { useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
  Github,
  Linkedin,
  Mail,
  ExternalLink,
  Download,
  Sun,
  Moon,
  Award,
  Calendar,
  MapPin,
  Send,
  ChevronDown,
  Code2,
  Briefcase,
  GraduationCap,
  Sparkles
} from 'lucide-react';
import Logo from './components/Logo';
import ParticleBackground from './components/ParticleBackground';
import ScrollProgress from './components/ScrollProgress';
import BackToTop from './components/BackToTop';
import SectionDivider from './components/SectionDivider';

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [typewriterText, setTypewriterText] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState('idle');

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setFormStatus('submitting');

    setTimeout(() => {
      setFormStatus('success');
      e.target.reset();

      setTimeout(() => {
        setFormStatus('idle');
      }, 5000);
    }, 1500);
  };

  const roles = [
    'MERN Stack Developer',
    'Full-Stack Engineer',
    'Problem Solver',
    'AI Enthusiast'
  ];

  useEffect(() => {
    let currentRole = 0;
    let currentChar = 0;
    let isDeleting = false;

    const type = () => {
      const current = roles[currentRole];
      const typeSpeed = isDeleting ? 50 : 100;
      const pauseTime = isDeleting ? 500 : 2000;

      if (!isDeleting && currentChar === current.length) {
        setTimeout(() => {
          isDeleting = true;
          type();
        }, pauseTime);
        return;
      }

      if (isDeleting && currentChar === 0) {
        isDeleting = false;
        currentRole = (currentRole + 1) % roles.length;
        setTimeout(type, 500);
        return;
      }

      setTypewriterText(
        isDeleting
          ? current.substring(0, currentChar - 1)
          : current.substring(0, currentChar + 1)
      );

      currentChar += isDeleting ? -1 : 1;
      setTimeout(type, typeSpeed);
    };

    const timer = setTimeout(type, 1000);
    return () => clearTimeout(timer);
  }, []);

  const skills = [
    { name: 'React.js', icon: '⚛️', level: 90, category: 'Frontend' },
    { name: 'Node.js', icon: '🟢', level: 85, category: 'Backend' },
    { name: 'MongoDB', icon: '🍃', level: 85, category: 'Database' },
    { name: 'Express.js', icon: '🚀', level: 85, category: 'Backend' },
    { name: 'JavaScript', icon: '💛', level: 90, category: 'Language' },
    { name: 'Python', icon: '🐍', level: 85, category: 'Language' },
    { name: 'Tailwind CSS', icon: '🎨', level: 80, category: 'Frontend' },
    { name: 'PostgreSQL', icon: '🐘', level: 75, category: 'Database' },
    { name: 'MySQL', icon: '🐬', level: 75, category: 'Database' },
    { name: 'Git/GitHub', icon: '📚', level: 85, category: 'Tools' },
    { name: 'Postman', icon: '📮', level: 80, category: 'Tools' },
    { name: 'REST APIs', icon: '🔌', level: 85, category: 'Backend' }
  ];

  const projects = [
    {
      id: 1,
      title: 'QuickBite',
      description: 'Full-stack food delivery platform with user authentication, restaurant listings, cart, and order tracking. Built RESTful APIs and designed MongoDB schemas.',
      image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=500&h=300&fit=crop',
      tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'Tailwind CSS'],
      category: 'Full-Stack',
      github: 'https://github.com/NANDYALASURESH',
      demo: 'https://quickbite-delta.vercel.app',
      status: 'Completed'
    },
    {
      id: 2,
      title: 'IntelliHealth',
      description: 'Healthcare web application to manage patient records, appointments, and lab reports with JWT-based authentication and role-based access.',
      image: '/intellihealth-screenshot.png',
      tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js', 'JWT'],
      category: 'Full-Stack',
      github: 'https://github.com/NANDYALASURESH',
      demo: 'https://intelli-health.vercel.app',
      status: 'Completed'
    },
    {
      id: 3,
      title: 'Personal Portfolio',
      description: 'Dynamic personal portfolio website built with React.js featuring smooth animations and responsive design.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop',
      tech: ['React.js', 'Tailwind CSS', 'Framer Motion'],
      category: 'Web App',
      github: 'https://github.com/NANDYALASURESH',
      demo: '#',
      status: 'Completed'
    }
  ];

  const certificates = [
    { name: 'Programming Foundation with JavaScript', issuer: 'Online Certification', year: '2024' },
    { name: 'Backend Development with Node.js and Express.js', issuer: 'Online Certification', year: '2024' },
    { name: 'MongoDB Database Fundamentals', issuer: 'MongoDB University', year: '2024' },
    { name: 'Python Programming', issuer: 'Online Certification', year: '2024' }
  ];

  const achievements = [
    {
      title: 'LeetCode Problem Solver',
      description: 'Solved 100+ coding problems using Python',
      icon: '💻',
      color: 'from-orange-500 to-red-500'
    },
    {
      title: 'Full Stack Projects',
      description: 'Developed and deployed multiple MERN stack applications',
      icon: '🚀',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      title: 'Backend Engineering',
      description: 'Expertise in REST APIs, JWT authentication, and database design',
      icon: '⚙️',
      color: 'from-purple-500 to-pink-500'
    }
  ];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(project => project.category === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className={`min-h-screen w-full max-w-full overflow-x-hidden relative ${darkMode
      ? 'bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100'
      : 'bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900'
      }`}>

      <ScrollProgress />
      <ParticleBackground darkMode={darkMode} />

      {/* Navigation */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-xl border-b transition-colors duration-300 ${darkMode
          ? 'bg-slate-900/80 border-slate-700/50'
          : 'bg-white/80 border-slate-200'
          } shadow-lg`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <Logo className="flex-shrink-0" />

            <div className="hidden md:flex items-center space-x-1 lg:space-x-2">
              {['Home', 'About Me', 'Skills', 'Projects', 'Certification', 'Resume', 'Contact'].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '')}`}
                  whileHover={{ scale: 1.05 }}
                  onClick={(e) => {
                    e.preventDefault();
                    let targetId = item.toLowerCase().replace(' ', '');
                    if (targetId === 'aboutme') targetId = 'about';
                    if (targetId === 'certification') targetId = 'certificates';

                    const element = document.getElementById(targetId);
                    if (element) {
                      element.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                      });
                    }
                  }}
                  className={`relative px-4 lg:px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 cursor-pointer group ${darkMode
                    ? 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                    : 'text-slate-700 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                >
                  {item}
                  <span className="absolute inset-x-2 -bottom-0.5 h-0.5 bg-gradient-to-r from-sky-400 to-emerald-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 rounded-full" />
                </motion.a>
              ))}
            </div>

            <div className="flex items-center space-x-3">
              <motion.button
                whileHover={{ scale: 1.1, rotate: 180 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setDarkMode(!darkMode)}
                className={`p-3 rounded-xl transition-all duration-300 ${darkMode
                  ? 'bg-gradient-to-br from-slate-800 to-slate-700 hover:from-slate-700 hover:to-slate-600 shadow-lg'
                  : 'bg-gradient-to-br from-slate-200 to-slate-100 hover:from-slate-300 hover:to-slate-200 shadow-md'
                  }`}
              >
                {darkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-indigo-600" />}
              </motion.button>

              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`md:hidden p-3 rounded-xl transition-colors ${darkMode
                  ? 'bg-slate-800 hover:bg-slate-700'
                  : 'bg-slate-100 hover:bg-slate-200'
                  }`}
              >
                <div className="w-6 h-6 flex flex-col justify-center items-center">
                  <span className={`block w-5 h-0.5 transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-1' : ''
                    } ${darkMode ? 'bg-slate-300' : 'bg-slate-600'}`} />
                  <span className={`block w-5 h-0.5 mt-1 transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''
                    } ${darkMode ? 'bg-slate-300' : 'bg-slate-600'}`} />
                  <span className={`block w-5 h-0.5 mt-1 transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-1' : ''
                    } ${darkMode ? 'bg-slate-300' : 'bg-slate-600'}`} />
                </div>
              </motion.button>
            </div>
          </div>

          {/* Mobile Menu */}
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{
              height: mobileMenuOpen ? 'auto' : 0,
              opacity: mobileMenuOpen ? 1 : 0
            }}
            transition={{ duration: 0.3 }}
            className={`md:hidden overflow-hidden border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'
              }`}
          >
            <div className="py-4 space-y-2">
              {['Home', 'About Me', 'Skills', 'Projects', 'Certification', 'Resume', 'Contact'].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '')}`}
                  whileHover={{ x: 10 }}
                  onClick={(e) => {
                    e.preventDefault();
                    let targetId = item.toLowerCase().replace(' ', '');
                    if (targetId === 'aboutme') targetId = 'about';
                    if (targetId === 'certification') targetId = 'certificates';

                    const element = document.getElementById(targetId);
                    if (element) {
                      element.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                      });
                    }
                    setMobileMenuOpen(false);
                  }}
                  className={`block px-4 py-3 text-base font-medium hover:text-sky-400 transition-colors cursor-pointer hover:bg-sky-500/10 rounded-lg ${darkMode ? 'text-slate-300' : 'text-slate-600'
                    }`}
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.nav>

      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        id="home"
        className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-20"
      >
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="relative w-40 h-40 mx-auto group">
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-400 via-emerald-400 to-purple-400 animate-spin-slow blur-md opacity-75" />
              <div className="relative w-full h-full rounded-full bg-gradient-to-br from-sky-400 to-emerald-400 p-1.5">
                <div className={`w-full h-full rounded-full overflow-hidden border-4 ${darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
                  } shadow-2xl group-hover:scale-105 transition-transform duration-300`}>
                  <img
                    src="/profile.jpg"
                    alt="Nandyala Suresh"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -inset-4 border-2 border-dashed border-sky-400/30 rounded-full"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <motion.p
              className="text-sm md:text-base font-semibold text-sky-400 mb-2 tracking-wider uppercase"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
            >
              Welcome to my portfolio
            </motion.p>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-tight">
              <span className="bg-gradient-to-r from-sky-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent animate-gradient">
                NANDYALA SURESH
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xl md:text-3xl mb-12 h-10 flex items-center justify-center"
          >
            <span className="text-sky-400 font-semibold">{typewriterText}</span>
            <span className="animate-pulse text-emerald-400 ml-1">|</span>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <motion.button
              whileHover={{ scale: 1.05, boxShadow: "0 20px 40px rgba(14, 165, 233, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const element = document.getElementById('projects');
                if (element) {
                  element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                  });
                }
              }}
              className="group px-10 py-4 bg-gradient-to-r from-sky-500 via-emerald-500 to-sky-500 rounded-xl font-bold text-lg hover:shadow-2xl transition-all cursor-pointer relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Briefcase size={20} />
                View My Work
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-sky-500 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                const element = document.getElementById('contact');
                if (element) {
                  element.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                  });
                }
              }}
              className={`px-10 py-4 border-2 rounded-xl font-bold text-lg transition-all cursor-pointer backdrop-blur-sm ${darkMode
                ? 'border-sky-400 text-sky-400 hover:bg-sky-400/10'
                : 'border-sky-600 text-sky-600 hover:bg-sky-50'
                }`}
            >
              Contact Me
            </motion.button>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.8 }}
            className="flex gap-4 justify-center mt-12"
          >
            {[
              { icon: Github, link: 'https://github.com/NANDYALASURESH', color: 'from-slate-600 to-slate-700' },
              { icon: Linkedin, link: '#', color: 'from-blue-600 to-blue-700' },
              { icon: Mail, link: 'mailto:nandyalasuresh55@gmail.com', color: 'from-emerald-600 to-emerald-700' }
            ].map((social, index) => (
              <motion.a
                key={index}
                whileHover={{ scale: 1.2, rotate: 360 }}
                whileTap={{ scale: 0.9 }}
                href={social.link}
                className={`p-4 rounded-xl bg-gradient-to-br ${social.color} text-white shadow-lg hover:shadow-xl transition-all`}
              >
                <social.icon size={24} />
              </motion.a>
            ))}
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 15, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-12 left-1/2 transform -translate-x-1/2"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm text-sky-400 font-medium">Scroll Down</span>
            <ChevronDown className="text-sky-400" size={32} />
          </div>
        </motion.div>
      </motion.section>

      <SectionDivider darkMode={darkMode} />

      {/* About Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        id="about"
        className={`w-full py-32 relative ${darkMode ? 'bg-slate-900/50' : 'bg-slate-50/80'
          }`}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid md:grid-cols-2 gap-16 items-center max-w-7xl mx-auto"
          >
            <motion.div variants={itemVariants} className="order-2 md:order-1">
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-sky-400 to-emerald-400 rounded-3xl blur-2xl opacity-25 group-hover:opacity-40 transition duration-1000" />
                <div className="relative w-full h-96 rounded-3xl bg-gradient-to-br from-sky-400 to-emerald-400 p-1">
                  <div className={`w-full h-full rounded-3xl flex items-center justify-center text-9xl ${darkMode ? 'bg-slate-900' : 'bg-white'
                    } shadow-2xl overflow-hidden`}>
                    <motion.div
                      animate={{ rotate: [0, 10, -10, 0] }}
                      transition={{ repeat: Infinity, duration: 5 }}
                    >
                      👨‍💻
                    </motion.div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="order-1 md:order-2">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 mb-6"
              >
                <Sparkles size={16} className="text-sky-400" />
                <span className="text-sky-400 font-semibold text-sm">About Me</span>
              </motion.div>

              <h2 className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-sky-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent leading-tight">
                Crafting Digital Experiences
              </h2>

              <p className={`text-lg mb-6 leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'
                }`}>
                AI & Data Science undergraduate with strong skills in <span className="text-sky-400 font-semibold">Python, JavaScript, React.js, Node.js</span>, and Machine Learning tools.
                Passionate about building scalable full-stack applications, AI-powered solutions, and creative problem-solving.
              </p>

              <p className={`text-lg mb-8 leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'
                }`}>
                Adept at working in team environments, learning new technologies quickly, and applying them to real-world projects.
                Currently pursuing B.Tech in AI & Data Science at Kakinada Institute of Engineering and Technology.
              </p>

              <div className="grid grid-cols-2 gap-6">
                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`p-6 rounded-2xl ${darkMode
                    ? 'bg-gradient-to-br from-slate-800 to-slate-700'
                    : 'bg-gradient-to-br from-white to-slate-50'
                    } shadow-xl border ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-sky-500/20">
                      <GraduationCap size={24} className="text-sky-400" />
                    </div>
                    <h4 className="font-bold text-lg text-sky-400">Education</h4>
                  </div>
                  <p className="font-medium">B.Tech AI & Data Science</p>
                  <p className="text-sm opacity-75 mt-1">CGPA: 7.0</p>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05, y: -5 }}
                  className={`p-6 rounded-2xl ${darkMode
                    ? 'bg-gradient-to-br from-slate-800 to-slate-700'
                    : 'bg-gradient-to-br from-white to-slate-50'
                    } shadow-xl border ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="p-2 rounded-lg bg-emerald-500/20">
                      <MapPin size={24} className="text-emerald-400" />
                    </div>
                    <h4 className="font-bold text-lg text-emerald-400">Location</h4>
                  </div>
                  <p className="font-medium">Andhra Pradesh</p>
                  <p className="text-sm opacity-75 mt-1">India</p>
                </motion.div>
              </div>

              {/* Achievement Stats */}
              <div className="grid grid-cols-3 gap-4 mt-8">
                {[
                  { value: '100+', label: 'Problems Solved' },
                  { value: '5+', label: 'Projects Built' },
                  { value: '10+', label: 'Technologies' }
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="text-3xl font-bold bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                      {stat.value}
                    </div>
                    <div className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      <SectionDivider darkMode={darkMode} />

      {/* Skills Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        id="skills"
        className="py-32"
      >
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 mb-6"
              >
                <Code2 size={16} className="text-sky-400" />
                <span className="text-sky-400 font-semibold text-sm">My Skills</span>
              </motion.div>

              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-sky-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent"
              >
                Technical Arsenal
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}
              >
                A comprehensive toolkit of modern technologies and frameworks
              </motion.p>
            </div>

            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6"
            >
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  whileHover={{ scale: 1.1, y: -10 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  className="relative group"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-sky-400 to-emerald-400 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500" />

                  <div className={`relative p-8 rounded-2xl text-center cursor-pointer ${darkMode
                    ? 'bg-slate-800/80 backdrop-blur-sm'
                    : 'bg-white/80 backdrop-blur-sm'
                    } shadow-lg hover:shadow-2xl transition-all duration-300 border ${darkMode ? 'border-slate-700' : 'border-slate-200'
                    }`}>
                    <div className="text-4xl mb-4 transform group-hover:scale-125 transition-transform duration-300">
                      {skill.icon}
                    </div>
                    <h3 className="font-bold text-sm mb-2">{skill.name}</h3>
                    <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                      {skill.category}
                    </p>

                    {/* Skill Level Badge */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0 }}
                      whileHover={{ opacity: 1, scale: 1 }}
                      className="absolute -top-3 -right-3 bg-gradient-to-r from-sky-500 to-emerald-500 text-white text-xs px-3 py-1.5 rounded-full font-bold shadow-lg"
                    >
                      {skill.level}%
                    </motion.div>

                    {/* Progress Bar */}
                    <div className="mt-4 h-1.5 bg-slate-200 dark:bg-slate-700 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: index * 0.05 }}
                        className="h-full bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full"
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            {/* Skills Tags */}
            <motion.div
              variants={itemVariants}
              className="mt-16 text-center"
            >
              <div className="flex flex-wrap justify-center gap-4">
                {[
                  { name: 'MERN Stack', color: 'from-sky-500 to-blue-600' },
                  { name: 'Full-Stack Development', color: 'from-emerald-500 to-teal-600' },
                  { name: 'AI & Machine Learning', color: 'from-orange-500 to-red-600' },
                  { name: 'Database Management', color: 'from-purple-500 to-pink-600' }
                ].map((tag, index) => (
                  <motion.span
                    key={index}
                    whileHover={{ scale: 1.1, y: -5 }}
                    className={`px-6 py-3 bg-gradient-to-r ${tag.color} text-white rounded-full text-sm font-bold shadow-lg hover:shadow-xl transition-all cursor-pointer`}
                  >
                    {tag.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      <SectionDivider darkMode={darkMode} />

      {/* Projects Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        id="projects"
        className={`py-32 ${darkMode ? 'bg-slate-900/50' : 'bg-slate-50/80'}`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 mb-6"
              >
                <Briefcase size={16} className="text-sky-400" />
                <span className="text-sky-400 font-semibold text-sm">Portfolio</span>
              </motion.div>

              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-sky-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent"
              >
                Featured Projects
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}
              >
                Showcasing my best work in full-stack development and web applications
              </motion.p>
            </div>

            <motion.div variants={itemVariants} className="flex justify-center mb-12">
              <div className={`flex rounded-2xl p-1.5 shadow-lg ${darkMode ? 'bg-slate-800' : 'bg-white'
                }`}>
                {['All', 'Web App', 'Full-Stack', 'APIs'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-8 py-3 rounded-xl font-semibold transition-all ${activeFilter === filter
                      ? 'bg-gradient-to-r from-sky-500 to-emerald-500 text-white shadow-lg scale-105'
                      : darkMode
                        ? 'text-slate-400 hover:text-white'
                        : 'text-slate-600 hover:text-slate-900'
                      }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="group relative"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-sky-400 to-emerald-400 rounded-3xl blur opacity-0 group-hover:opacity-30 transition duration-500" />

                  <div className={`relative rounded-3xl overflow-hidden shadow-xl transition-all duration-300 ${darkMode ? 'bg-slate-800' : 'bg-white'
                    } border ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                    <div className="relative overflow-hidden h-56">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent opacity-60" />

                      <div className="absolute top-4 right-4">
                        <span className={`px-4 py-2 text-xs font-bold rounded-full backdrop-blur-md ${project.status === 'Completed'
                          ? 'bg-emerald-500/90 text-white'
                          : 'bg-orange-500/90 text-white'
                          } shadow-lg`}>
                          {project.status}
                        </span>
                      </div>

                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-2xl font-bold text-white mb-1">{project.title}</h3>
                      </div>
                    </div>

                    <div className="p-6">
                      <p className={`mb-6 leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'
                        }`}>
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech) => (
                          <span
                            key={tech}
                            className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-sky-500/20 to-emerald-500/20 text-sky-400 border border-sky-500/30"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex gap-4">
                        <motion.a
                          whileHover={{ scale: 1.05 }}
                          href={project.github}
                          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-white font-semibold transition-colors"
                        >
                          <Github size={18} />
                          Code
                        </motion.a>
                        <motion.a
                          whileHover={{ scale: 1.05 }}
                          href={project.demo}
                          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-emerald-500 text-white font-semibold transition-all hover:shadow-lg"
                        >
                          <ExternalLink size={18} />
                          Live Demo
                        </motion.a>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      <SectionDivider darkMode={darkMode} />

      {/* Achievements Section */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <div className="text-center mb-16">
              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-sky-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent"
              >
                Achievements
              </motion.h2>
            </div>

            <motion.div
              variants={itemVariants}
              className="grid md:grid-cols-3 gap-8"
            >
              {achievements.map((achievement, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -10, scale: 1.02 }}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className={`absolute -inset-0.5 bg-gradient-to-r ${achievement.color} rounded-3xl blur opacity-20 group-hover:opacity-40 transition duration-500`} />

                  <div className={`relative p-8 rounded-3xl ${darkMode ? 'bg-slate-800' : 'bg-white'
                    } shadow-xl border ${darkMode ? 'border-slate-700' : 'border-slate-200'} text-center`}>
                    <div className="text-6xl mb-6">{achievement.icon}</div>
                    <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                      {achievement.title}
                    </h3>
                    <p className={`leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                      {achievement.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Certificates Section */}
      <section id="certificates" className={`py-32 ${darkMode ? 'bg-slate-900/50' : 'bg-slate-50/80'}`}>
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 mb-6"
              >
                <Award size={16} className="text-sky-400" />
                <span className="text-sky-400 font-semibold text-sm">Certifications</span>
              </motion.div>

              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-sky-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent"
              >
                Certificates & Learning
              </motion.h2>
            </div>

            <motion.div
              variants={itemVariants}
              className="grid md:grid-cols-2 gap-8"
            >
              {certificates.map((cert, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02, y: -5 }}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-sky-400 to-emerald-400 rounded-2xl blur opacity-0 group-hover:opacity-30 transition duration-500" />

                  <div className={`relative p-8 rounded-2xl shadow-lg border-l-4 border-sky-400 ${darkMode ? 'bg-slate-800' : 'bg-white'
                    } border ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
                    <div className="flex items-start gap-6">
                      <div className="p-4 rounded-xl bg-gradient-to-br from-sky-500/20 to-emerald-500/20 border border-sky-500/20">
                        <Award className="text-sky-400" size={32} />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-xl mb-3">{cert.name}</h3>
                        <p className={`mb-2 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                          {cert.issuer}
                        </p>
                        <p className="text-sm text-sky-400 flex items-center font-semibold">
                          <Calendar size={14} className="mr-2" />
                          {cert.year}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-32">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 mb-6"
            >
              <Download size={16} className="text-sky-400" />
              <span className="text-sky-400 font-semibold text-sm">Resume</span>
            </motion.div>

            <motion.h2
              variants={itemVariants}
              className="text-4xl md:text-5xl font-bold mb-8 bg-gradient-to-r from-sky-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent"
            >
              Get My Resume
            </motion.h2>

            <motion.p
              variants={itemVariants}
              className={`text-lg mb-12 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}
            >
              Download my complete resume to learn more about my experience, education, and technical skills.
            </motion.p>

            <motion.a
              href="https://drive.google.com/uc?export=download&id=1Sf8QMSXASBgKQ1joFdVZpDWaWfR4Oyd8"
              download="Nandyala_Suresh_Resume.pdf"
              rel="noopener noreferrer"
              variants={itemVariants}
              whileHover={{ scale: 1.05, boxShadow: "0 25px 50px rgba(14, 165, 233, 0.3)" }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-sky-500 via-emerald-500 to-sky-500 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all"
            >
              <Download size={24} />
              Download Resume (PDF)
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        id="contact"
        className={`py-32 ${darkMode ? 'bg-slate-900/50' : 'bg-slate-50/80'}`}
      >
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <div className="text-center mb-16">
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 mb-6"
              >
                <Mail size={16} className="text-sky-400" />
                <span className="text-sky-400 font-semibold text-sm">Contact</span>
              </motion.div>

              <motion.h2
                variants={itemVariants}
                className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-sky-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent"
              >
                Let's Connect
              </motion.h2>

              <motion.p
                variants={itemVariants}
                className={`text-lg max-w-2xl mx-auto ${darkMode ? 'text-slate-400' : 'text-slate-600'
                  }`}
              >
                Have a project in mind or just want to chat? Feel free to reach out!
              </motion.p>
            </div>

            <div className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto">
              <motion.div variants={itemVariants}>
                <h3 className="text-3xl font-bold mb-8">Get In Touch</h3>
                <p className={`text-lg mb-10 leading-relaxed ${darkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}>
                  I'm always interested in hearing about new opportunities,
                  collaborations, or just having a chat about technology and development.
                </p>

                <div className="space-y-6">
                  {[
                    { icon: Mail, text: 'nandyalasuresh2004@gmail.com', link: 'mailto:nandyalasuresh2004@gmail.com', color: 'from-emerald-500 to-teal-600' },
                    { icon: Github, text: 'GitHub Profile', link: 'https://github.com/NANDYALASURESH', color: 'from-slate-600 to-slate-700' },
                    { icon: Linkedin, text: 'LinkedIn Profile', link: '#', color: 'from-blue-600 to-blue-700' }
                  ].map((item, index) => (
                    <motion.a
                      key={index}
                      whileHover={{ x: 10, scale: 1.02 }}
                      href={item.link}
                      className={`flex items-center gap-6 p-6 rounded-2xl ${darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-slate-50'
                        } shadow-lg transition-all group border ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}
                    >
                      <div className={`p-4 rounded-xl bg-gradient-to-br ${item.color} shadow-lg`}>
                        <item.icon className="text-white" size={24} />
                      </div>
                      <span className="font-semibold text-lg">{item.text}</span>
                    </motion.a>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={itemVariants}>
                <form className="space-y-6" onSubmit={handleContactSubmit}>
                  {formStatus === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: -20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-6 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border-2 border-emerald-500 rounded-2xl text-emerald-400 text-center font-bold shadow-lg"
                    >
                      ✓ Message sent successfully! I'll get back to you soon.
                    </motion.div>
                  )}

                  <div>
                    <label className={`block mb-2 font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      Your Name
                    </label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      required
                      className={`w-full p-4 rounded-xl border-2 focus:outline-none focus:border-sky-400 transition-all ${darkMode
                        ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                        } shadow-sm`}
                    />
                  </div>

                  <div>
                    <label className={`block mb-2 font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      Your Email
                    </label>
                    <input
                      type="email"
                      placeholder="john@example.com"
                      required
                      className={`w-full p-4 rounded-xl border-2 focus:outline-none focus:border-sky-400 transition-all ${darkMode
                        ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                        } shadow-sm`}
                    />
                  </div>

                  <div>
                    <label className={`block mb-2 font-semibold ${darkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                      Your Message
                    </label>
                    <textarea
                      rows={6}
                      placeholder="Tell me about your project..."
                      required
                      className={`w-full p-4 rounded-xl border-2 focus:outline-none focus:border-sky-400 transition-all resize-none ${darkMode
                        ? 'bg-slate-800 border-slate-700 text-white placeholder-slate-500'
                        : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400'
                        } shadow-sm`}
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02, boxShadow: "0 20px 40px rgba(14, 165, 233, 0.3)" }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={formStatus === 'submitting'}
                    className={`w-full flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-sky-500 via-emerald-500 to-sky-500 rounded-xl font-bold text-lg hover:shadow-2xl transition-all ${formStatus === 'submitting' ? 'opacity-70 cursor-not-allowed' : ''
                      }`}
                  >
                    <Send size={20} className={formStatus === 'submitting' ? 'animate-pulse' : ''} />
                    {formStatus === 'submitting' ? 'Sending...' : 'Send Message'}
                  </motion.button>
                </form>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className={`py-16 border-t ${darkMode
        ? 'border-slate-800 bg-slate-950'
        : 'border-slate-200 bg-white'
        }`}>
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-center md:text-left"
            >
              <h3 className="text-3xl font-bold bg-gradient-to-r from-sky-400 via-emerald-400 to-purple-400 bg-clip-text text-transparent mb-2">
                Nandyala Suresh
              </h3>
              <p className={`text-lg ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                MERN Stack Developer | AI Enthusiast
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="flex gap-4"
            >
              {[
                { icon: Github, link: 'https://github.com/NANDYALASURESH', color: 'from-slate-600 to-slate-700' },
                { icon: Linkedin, link: '#', color: 'from-blue-600 to-blue-700' },
                { icon: Mail, link: 'mailto:nandyalasuresh55@gmail.com', color: 'from-emerald-600 to-emerald-700' }
              ].map((social, index) => (
                <motion.a
                  key={index}
                  whileHover={{ scale: 1.2, rotate: 360 }}
                  whileTap={{ scale: 0.9 }}
                  href={social.link}
                  className={`p-4 rounded-xl bg-gradient-to-br ${social.color} text-white shadow-lg hover:shadow-xl transition-all`}
                >
                  <social.icon size={24} />
                </motion.a>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mt-12 pt-8 border-t border-slate-800"
          >
            <p className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              © 2025 Nandyala Suresh. Built with ❤️ using React.js & Tailwind CSS
            </p>
          </motion.div>
        </div>
      </footer>

      {/* Back to Top Button */}
      <BackToTop />

      {/* Background Gradient Orbs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360],
            x: [0, 100, 0],
            y: [0, -100, 0]
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-br from-sky-500/20 to-emerald-500/20 rounded-full blur-3xl"
        />

        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0],
            x: [0, -100, 0],
            y: [0, 100, 0]
          }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-96 h-96 bg-gradient-to-tr from-emerald-500/20 to-purple-500/20 rounded-full blur-3xl"
        />

        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            rotate: [0, -180, -360],
            x: [0, -50, 0],
            y: [0, 50, 0]
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute top-1/2 right-1/4 w-72 h-72 bg-gradient-to-br from-purple-500/15 to-pink-500/15 rounded-full blur-3xl"
        />
      </div>
    </div>
  );
};

export default Portfolio;