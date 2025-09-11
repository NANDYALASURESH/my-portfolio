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
  Code, 
  Database, 
  Server, 
  Smartphone,
  Award,
  Calendar,
  MapPin,
  Send,
  ChevronDown,
  Filter
} from 'lucide-react';
import Logo from './components/Logo';

const Portfolio = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [activeFilter, setActiveFilter] = useState('All');
  const [isTyping, setIsTyping] = useState(true);
  const [typewriterText, setTypewriterText] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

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
    
    const typeSpeed = isDeleting ? 50 : 100;
    const pauseTime = isDeleting ? 500 : 2000;
    
    const type = () => {
      const current = roles[currentRole];
      
      if (!isDeleting && currentChar === current.length) {
        setTimeout(() => setIsDeleting(true), pauseTime);
        return;
      }
      
      if (isDeleting && currentChar === 0) {
        setIsDeleting(false);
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
    { name: 'React.js', icon: '⚛️', level: 90 },
    { name: 'Node.js', icon: '🟢', level: 85 },
    { name: 'MongoDB', icon: '🍃', level: 80 },
    { name: 'Express.js', icon: '🚀', level: 85 },
    { name: 'JavaScript', icon: '💛', level: 90 },
    { name: 'Python', icon: '🐍', level: 88 },
    { name: 'MySQL', icon: '🐬', level: 75 },
    { name: 'Git/GitHub', icon: '📚', level: 85 }
  ];

  const projects = [
    {
      id: 1,
      title: 'IntelliHealth Suite',
      description: 'An LLM-Integrated Smart Healthcare System with AI-driven medical diagnosis, secure health records, and real-time analytics.',
      image: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=500&h=300&fit=crop',
      tech: ['React.js', 'Node.js', 'MongoDB', 'LLM', 'REST APIs'],
      category: 'Full-Stack',
      github: '#',
      demo: '#',
      status: 'In Progress'
    },
    {
      id: 2,
      title: 'MasterMind Learning Platform',
      description: 'Centralized online education hub aggregating courses from multiple providers with advanced filtering and unified learning experience.',
      image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=500&h=300&fit=crop',
      tech: ['React.js', 'Node.js', 'MongoDB', 'Express.js'],
      category: 'Web App',
      github: '#',
      demo: 'https://master-mind-hwe81mn9b-sureshs-projects-460bee00.vercel.app',
      status: 'Completed'
    },
    {
      id: 3,
      title: 'Personal Portfolio',
      description: 'Dynamic personal portfolio website built with React.js featuring smooth animations and responsive design.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop',
      tech: ['React.js', 'CSS3', 'JavaScript', 'Framer Motion'],
      category: 'Web App',
      github: '#',
      demo: 'https://my-portfolio-topaz-six-xt0w0bx2c3.vercel.app',
      status: 'Completed'
    }
  ];

  const certificates = [
    { name: 'Developer Foundation Certificate', issuer: 'Tech Institute', year: '2024' },
    { name: 'Programming Foundation With Python', issuer: 'Python Institute', year: '2023' },
    { name: 'Introduction to Database', issuer: 'Database Academy', year: '2023' },
    { name: 'Build Your Own Dynamic Applications', issuer: 'Web Academy', year: '2024' }
  ];

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  // Add new animation variants
  const pageVariants = {
    initial: {
      opacity: 0,
      y: 50
    },
    animate: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.6, -0.05, 0.01, 0.99]
      }
    },
    exit: {
      opacity: 0,
      y: -50,
      transition: {
        duration: 0.4
      }
    }
  };

  const fadeInVariants = {
    initial: { opacity: 0 },
    animate: { 
      opacity: 1,
      transition: {
        duration: 1,
        staggerChildren: 0.2
      }
    }
  };

  const staggerContainer = {
    animate: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className={`min-h-screen w-full overflow-x-hidden ${
      darkMode 
        ? 'bg-slate-900 text-slate-100' 
        : 'bg-white text-slate-900'
    }`}>
      
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        className={`fixed top-0 left-0 right-0 z-50 backdrop-blur-md border-b transition-colors duration-300 ${
          darkMode 
            ? 'bg-slate-900/95 border-slate-700' 
            : 'bg-white/95 border-slate-200'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Logo className="flex-shrink-0" />
            
            <div className="hidden md:flex items-center space-x-4 lg:space-x-6">
              {['Home', 'About Me', 'Skills', 'Projects', 'Certification', 'Resume', 'Contact'].map((item) => (
                <motion.a
                  key={item}
                  href={`#${item.toLowerCase().replace(' ', '')}`}
                  whileHover={{ scale: 1.05, color: '#0ea5e9' }}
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
                  className={`relative px-2 lg:px-3 py-2 text-xs lg:text-sm font-medium hover:text-sky-400 transition-all duration-300 cursor-pointer before:absolute before:inset-x-0 before:bottom-0 before:h-0.5 before:bg-sky-400 before:scale-x-0 before:transition-transform before:duration-300 hover:before:scale-x-100 ${
                    darkMode ? 'text-slate-300' : 'text-slate-600'
                  }`}
                >
                  {item}
                </motion.a>
              ))}
            </div>

            <div className="flex items-center space-x-3">
              {/* Dark mode toggle and mobile menu button */}
              {/* Dark mode toggle - always visible */}
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setDarkMode(!darkMode)}
                className={`p-2 rounded-lg transition-colors ${
                  darkMode 
                    ? 'bg-slate-800 hover:bg-slate-700' 
                    : 'bg-slate-100 hover:bg-slate-200'
                }`}
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </motion.button>

              {/* Mobile menu button - only on small screens */}
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`md:hidden p-2 rounded-lg transition-colors ${
                  darkMode 
                    ? 'bg-slate-800 hover:bg-slate-700' 
                    : 'bg-slate-100 hover:bg-slate-200'
                }`}
              >
                <div className="w-6 h-6 flex flex-col justify-center items-center">
                  <span className={`block w-5 h-0.5 transition-all duration-300 ${
                    mobileMenuOpen ? 'rotate-45 translate-y-1' : ''
                  } ${darkMode ? 'bg-slate-300' : 'bg-slate-600'}`} />
                  <span className={`block w-5 h-0.5 mt-1 transition-all duration-300 ${
                    mobileMenuOpen ? 'opacity-0' : ''
                  } ${darkMode ? 'bg-slate-300' : 'bg-slate-600'}`} />
                  <span className={`block w-5 h-0.5 mt-1 transition-all duration-300 ${
                    mobileMenuOpen ? '-rotate-45 -translate-y-1' : ''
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
            className={`md:hidden overflow-hidden border-t ${
              darkMode ? 'border-slate-700' : 'border-slate-200'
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
                  className={`block px-4 py-3 text-base font-medium hover:text-sky-400 transition-colors cursor-pointer hover:bg-sky-500/10 rounded-lg ${
                    darkMode ? 'text-slate-300' : 'text-slate-600'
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
        initial="initial"
        animate="animate"
        exit="exit"
        variants={pageVariants}
        id="home" 
        className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
      >
        <div className="relative z-10 container mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-sky-400 to-emerald-400 p-1">
              <div className={`w-full h-full rounded-full overflow-hidden ${
                darkMode ? 'bg-slate-900' : 'bg-white'
              }`}>
                <img 
                  src="https://res-console.cloudinary.com/sanesh-ccbp-tech/thumbnails/v1/image/upload/v1756573240/V2hhdHNBcHBfSW1hZ2VfMjAyNS0wOC0zMF9hdF8yMi4yOS41MV8wYTk4MzRhN19namt3OWY=/drilldown"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>
          
          <motion.h1
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            NANDYALA SURESH
          </motion.h1>
          
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-xl md:text-2xl mb-8 h-8"
          >
            <span className="text-sky-400">{typewriterText}</span>
            <span className="animate-pulse">|</span>
          </motion.div>
          
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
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
              className="px-8 py-3 bg-gradient-to-r from-sky-500 to-emerald-500 rounded-lg font-semibold hover:shadow-lg transition-shadow cursor-pointer"
            >
              View My Work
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
              className={`px-8 py-3 border-2 border-sky-400 rounded-lg font-semibold hover:bg-sky-400 hover:text-slate-900 transition-colors cursor-pointer ${
                darkMode ? 'text-sky-400' : 'text-sky-600'
              }`}
            >
              Contact Me
            </motion.button>
          </motion.div>
        </div>
        
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <ChevronDown className="text-sky-400" size={32} />
        </motion.div>
      </motion.section>

      {/* About Section */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInVariants}
        id="about"
        className={`w-full py-20 ${darkMode ? 'bg-slate-800/50' : 'bg-slate-50/50'}`}
      >
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
            className="grid md:grid-cols-2 gap-12 items-center"
          >
            <motion.div variants={itemVariants}>
              <div className="w-80 h-80 mx-auto rounded-full bg-gradient-to-br from-sky-400 to-emerald-400 p-2">
                <div className={`w-full h-full rounded-full flex items-center justify-center text-6xl font-bold ${
                  darkMode ? 'bg-slate-800' : 'bg-slate-50'
                }`}>
                  👨‍💻
                </div>
              </div>
            </motion.div>
            
            <motion.div variants={itemVariants}>
              <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent">
                About Me
              </h2>
              <p className={`text-lg mb-6 leading-relaxed ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}>
                AI & Data Science undergraduate with strong skills in Python, JavaScript, React.js, Node.js, and Machine Learning tools. 
                Passionate about building scalable full-stack applications, AI-powered solutions, and problem-solving.
              </p>
              <p className={`text-lg mb-8 leading-relaxed ${
                darkMode ? 'text-slate-300' : 'text-slate-600'
              }`}>
                Adept at working in team environments, learning new technologies quickly, and applying them to real-world projects. 
                Currently pursuing B.Tech in AI & Data Science at Kakinada Institute of Engineering and Technology.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-white'} shadow-lg`}>
                  <h4 className="font-semibold text-sky-400 mb-2">Education</h4>
                  <p className="text-sm">B.Tech AI & Data Science</p>
                  <p className="text-xs opacity-75">CGPA: 7.0</p>
                </div>
                <div className={`p-4 rounded-lg ${darkMode ? 'bg-slate-700' : 'bg-white'} shadow-lg`}>
                  <h4 className="font-semibold text-emerald-400 mb-2">Location</h4>
                  <p className="text-sm flex items-center">
                    <MapPin size={16} className="mr-1" />
                    Andhra Pradesh, IN
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Skills Section */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={staggerContainer}
        id="skills"
        className="py-20"
      >
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent"
            >
              Technical Skills
            </motion.h2>
            
            <motion.div 
              variants={itemVariants}
              className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6"
            >
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.name}
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className={`relative p-6 rounded-2xl text-center cursor-pointer group ${
                    darkMode ? 'bg-slate-800 hover:bg-slate-700' : 'bg-white hover:bg-slate-50'
                  } shadow-lg hover:shadow-xl transition-all duration-300`}
                >
                  <div className="text-3xl mb-3">{skill.icon}</div>
                  <h3 className="font-semibold text-sm mb-2">{skill.name}</h3>
                  
                  {/* Skill level indicator */}
                  <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-sky-400/50 transition-all duration-300" />
                  
                  {/* Floating skill level on hover */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileHover={{ opacity: 1, y: 0 }}
                    className="absolute -top-2 -right-2 bg-sky-500 text-white text-xs px-2 py-1 rounded-full font-bold shadow-lg"
                  >
                    {skill.level}%
                  </motion.div>
                  
                  {/* Subtle glow effect */}
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-sky-400/0 to-emerald-400/0 group-hover:from-sky-400/10 group-hover:to-emerald-400/10 transition-all duration-300" />
                </motion.div>
              ))}
            </motion.div>
            
            {/* Skills summary */}
            <motion.div 
              variants={itemVariants}
              className="mt-12 text-center"
            >
              <div className="flex flex-wrap justify-center gap-3">
                <span className="px-4 py-2 bg-sky-500/20 text-sky-400 rounded-full text-sm border border-sky-500/30">
                  MERN Stack
                </span>
                <span className="px-4 py-2 bg-emerald-500/20 text-emerald-400 rounded-full text-sm border border-emerald-500/30">
                  Full-Stack Development
                </span>
                <span className="px-4 py-2 bg-orange-500/20 text-orange-400 rounded-full text-sm border border-orange-500/30">
                  AI & Machine Learning
                </span>
                <span className="px-4 py-2 bg-purple-500/20 text-purple-400 rounded-full text-sm border border-purple-500/30">
                  Database Management
                </span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Projects Section */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInVariants}
        id="projects"
        className={darkMode ? 'bg-slate-800/50' : 'bg-slate-50/50'}
      >
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent"
            >
              Featured Projects
            </motion.h2>
            
            <motion.div variants={itemVariants} className="flex justify-center mb-8">
              <div className={`flex rounded-lg p-1 ${darkMode ? 'bg-slate-700' : 'bg-slate-200'}`}>
                {['All', 'Web App', 'Full-Stack', 'APIs'].map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-6 py-2 rounded-md transition-all ${
                      activeFilter === filter
                        ? 'bg-sky-500 text-white shadow-lg'
                        : darkMode 
                          ? 'text-slate-300 hover:text-white' 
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
              {filteredProjects.map((project) => (
                <motion.div
                  key={project.id}
                  whileHover={{ y: -10 }}
                  className={`rounded-xl overflow-hidden shadow-lg transition-all duration-300 ${
                    darkMode ? 'bg-slate-700' : 'bg-white'
                  }`}
                >
                  <div className="relative overflow-hidden">
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-48 object-cover transition-transform duration-300 hover:scale-110"
                    />
                    <div className="absolute top-4 right-4">
                      <span className={`px-3 py-1 text-xs rounded-full ${
                        project.status === 'Completed' 
                          ? 'bg-emerald-500 text-white' 
                          : 'bg-orange-500 text-white'
                      }`}>
                        {project.status}
                      </span>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold mb-3">{project.title}</h3>
                    <p className={`mb-4 text-sm leading-relaxed ${
                      darkMode ? 'text-slate-300' : 'text-slate-600'
                    }`}>
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-3 py-1 text-xs rounded-full bg-sky-500/20 text-sky-400 border border-sky-500/30"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    
                    <div className="flex gap-4">
                      <motion.a
                        whileHover={{ scale: 1.1 }}
                        href={project.github}
                        className="flex items-center gap-2 text-sky-400 hover:text-sky-300 transition-colors"
                      >
                        <Github size={16} />
                        Code
                      </motion.a>
                      <motion.a
                        whileHover={{ scale: 1.1 }}
                        href={project.demo}
                        className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
                      >
                        <ExternalLink size={16} />
                        Demo
                      </motion.a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </motion.section>

      {/* Certificates Section */}
      <section id="certificates" className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent"
            >
              Certificates & Achievements
            </motion.h2>
            
            <motion.div 
              variants={itemVariants}
              className="grid md:grid-cols-2 gap-6"
            >
              {certificates.map((cert, index) => (
                <motion.div
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  className={`p-6 rounded-xl shadow-lg border-l-4 border-sky-400 ${
                    darkMode ? 'bg-slate-800' : 'bg-white'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-sky-500/20">
                      <Award className="text-sky-400" size={24} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg mb-2">{cert.name}</h3>
                      <p className={`text-sm mb-1 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                        {cert.issuer}
                      </p>
                      <p className="text-xs text-sky-400 flex items-center">
                        <Calendar size={12} className="mr-1" />
                        {cert.year}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className={darkMode ? 'bg-slate-800/50' : 'bg-slate-50/50'}>
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-4xl font-bold mb-8 bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent"
            >
              Resume
            </motion.h2>
            
            <motion.p 
              variants={itemVariants}
              className={`text-lg mb-8 ${darkMode ? 'text-slate-300' : 'text-slate-600'}`}
            >
              Download my complete resume to learn more about my experience, education, and skills.
            </motion.p>
            
            <motion.a
              href="https://drive.google.com/uc?export=download&id=1FDl_mTJPLQpRos5ZGIB0On5PUjMQmw5_"
              download="Nandyala_Suresh_Resume.pdf"
              rel="noopener noreferrer"
              variants={itemVariants}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-sky-500 to-emerald-500 rounded-lg font-semibold text-lg hover:shadow-xl transition-shadow"
            >
              <Download size={20} />
              Download CV (PDF)
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* Contact Section - inherits parent background */}
      <motion.section
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        variants={fadeInVariants}
        id="contact"
        className="py-20"
      >
        <div className="max-w-6xl mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={containerVariants}
          >
            <motion.h2 
              variants={itemVariants}
              className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent"
            >
              Get In Touch
            </motion.h2>
            
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div variants={itemVariants}>
                <h3 className="text-2xl font-semibold mb-6">Let's Connect</h3>
                <p className={`text-lg mb-8 leading-relaxed ${
                  darkMode ? 'text-slate-300' : 'text-slate-600'
                }`}>
                  I'm always interested in hearing about new opportunities, 
                  collaborations, or just having a chat about technology and development.
                </p>
                
                <div className="space-y-4">
                  <motion.a
                    whileHover={{ x: 10 }}
                    href="mailto:nandyalasuresh55@gmail.com"
                    className="flex items-center gap-4 p-4 rounded-lg hover:bg-sky-500/10 transition-colors"
                  >
                    <Mail className="text-sky-400" size={20} />
                    <span>nandyalasuresh55@gmail.com</span>
                  </motion.a>
                  
                  <motion.a
                    whileHover={{ x: 10 }}
                    href="https://github.com/NANDYALASURESH"
                    className="flex items-center gap-4 p-4 rounded-lg hover:bg-sky-500/10 transition-colors"
                  >
                    <Github className="text-sky-400" size={20} />
                    <span>GitHub Profile</span>
                  </motion.a>
                  
                  <motion.a
                    whileHover={{ x: 10 }}
                    href="#"
                    className="flex items-center gap-4 p-4 rounded-lg hover:bg-sky-500/10 transition-colors"
                  >
                    <Linkedin className="text-sky-400" size={20} />
                    <span>LinkedIn Profile</span>
                  </motion.a>
                </div>
              </motion.div>
              
              <motion.div variants={itemVariants}>
                <form className="space-y-6">
                  <div>
                    <input
                      type="text"
                      placeholder="Your Name"
                      className={`w-full p-4 rounded-lg border focus:outline-none focus:border-sky-400 transition-colors ${
                        darkMode 
                          ? 'bg-slate-800 border-slate-600 text-white placeholder-slate-400' 
                          : 'bg-white border-slate-300 text-slate-900 placeholder-slate-500'
                      }`}
                    />
                  </div>
                  
                  <div>
                    <input
                      type="email"
                      placeholder="Your Email"
                      className={`w-full p-4 rounded-lg border focus:outline-none focus:border-sky-400 transition-colors ${
                        darkMode 
                          ? 'bg-slate-800 border-slate-600 text-white placeholder-slate-400' 
                          : 'bg-white border-slate-300 text-slate-900 placeholder-slate-500'
                      }`}
                    />
                  </div>
                  
                  <div>
                    <textarea
                      rows={5}
                      placeholder="Your Message"
                      className={`w-full p-4 rounded-lg border focus:outline-none focus:border-sky-400 transition-colors resize-none ${
                        darkMode 
                          ? 'bg-slate-800 border-slate-600 text-white placeholder-slate-400' 
                          : 'bg-white border-slate-300 text-slate-900 placeholder-slate-500'
                      }`}
                    />
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-sky-500 to-emerald-500 rounded-lg font-semibold hover:shadow-lg transition-shadow"
                  >
                    <Send size={20} />
                    Send Message
                  </motion.button>
                </form>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <footer className={`py-12 border-t ${
        darkMode 
          ? 'border-slate-700' 
          : 'border-slate-200'
      }`}>
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-center md:text-left mb-6 md:mb-0"
            >
              <h3 className="text-2xl font-bold bg-gradient-to-r from-sky-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                Nandyala Suresh
              </h3>
              <p className={`${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                MERN Stack Developer | AI Enthusiast
              </p>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="flex gap-6"
            >
              <motion.a
                whileHover={{ scale: 1.2, rotate: 360 }}
                href="https://github.com/NANDYALASURESH"
                className="p-3 rounded-full bg-sky-500/20 text-sky-400 hover:bg-sky-500/30 transition-colors"
              >
                <Github size={20} />
              </motion.a>
              
              <motion.a
                whileHover={{ scale: 1.2, rotate: 360 }}
                href="#"
                className="p-3 rounded-full bg-sky-500/20 text-sky-400 hover:bg-sky-500/30 transition-colors"
              >
                <Linkedin size={20} />
              </motion.a>
              
              <motion.a
                whileHover={{ scale: 1.2, rotate: 360 }}
                href="mailto:nandyalasuresh55@gmail.com"
                className="p-3 rounded-full bg-sky-500/20 text-sky-400 hover:bg-sky-500/30 transition-colors"
              >
                <Mail size={20} />
              </motion.a>
            </motion.div>
          </div>
          
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-center mt-8 pt-8 border-t border-slate-700"
          >
            <p className={`text-sm ${darkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              © 2025 Nandyala Suresh. Built with React.js & Tailwind CSS
            </p>
          </motion.div>
        </div>
      </footer>

      {/* Floating Action Button */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="fixed bottom-8 right-8 z-50"
      >
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="p-4 rounded-full bg-gradient-to-r from-sky-500 to-emerald-500 shadow-lg hover:shadow-xl transition-shadow"
        >
          <ChevronDown className="rotate-180" size={24} />
        </motion.button>
      </motion.div>

      {/* Background Effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-sky-500/10 to-emerald-500/10 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            rotate: [360, 180, 0]
          }}
          transition={{ 
            duration: 25,
            repeat: Infinity,
            ease: "linear"
          }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-emerald-500/10 to-orange-500/10 rounded-full blur-3xl"
        />
      </div>
    </div>
  );
};

export default Portfolio;