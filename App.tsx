
import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight, 
  Sun, 
  Moon, 
  MessageCircle,
  Menu,
  X,
  Instagram,
  Twitter,
  Award,
  ExternalLink,
  ChevronRight
} from 'lucide-react';
import { 
  SERVICES, 
  SKILLS, 
  EXPERIENCES, 
  PROJECTS, 
  TESTIMONIALS, 
  CERTIFICATIONS 
} from './constants';

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'services', 'skills', 'experience', 'portfolio', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element && scrollPosition >= element.offsetTop && scrollPosition < element.offsetTop + element.offsetHeight) {
          setActiveSection(section);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Account for fixed header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  const whatsappLink = "https://wa.me/918388936500";

  return (
    <div className={`${isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'} min-h-screen transition-colors duration-300 font-sans antialiased`}>
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 border-b ${isDarkMode ? 'bg-slate-950/80 border-slate-800' : 'bg-white/80 border-slate-200'} bg-blur`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center space-x-2">
              <span className="text-2xl font-bold gradient-text">Raja Jha.</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              {['Home', 'About', 'Services', 'Experience', 'Portfolio', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={(e) => scrollToSection(e, item.toLowerCase())}
                  className={`text-sm font-medium transition-colors hover:text-blue-500 ${activeSection === item.toLowerCase() ? 'text-blue-500' : isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}
                >
                  {item}
                </a>
              ))}
              <button
                onClick={toggleTheme}
                aria-label="Toggle Dark Mode"
                className={`p-2 rounded-full transition-colors ${isDarkMode ? 'bg-slate-800 text-yellow-400 hover:bg-slate-700' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-2.5 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 active:scale-95"
              >
                Hire Me
              </a>
            </div>

            {/* Mobile Menu Toggle */}
            <div className="md:hidden flex items-center space-x-4">
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-full ${isDarkMode ? 'bg-slate-800 text-yellow-400' : 'bg-slate-200 text-slate-700'}`}
              >
                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button onClick={toggleMenu} className={isDarkMode ? 'text-slate-100' : 'text-slate-900'}>
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className={`md:hidden absolute top-20 w-full border-b ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'} py-8 px-4 space-y-6 shadow-2xl animate-in slide-in-from-top duration-300`}>
            {['Home', 'About', 'Services', 'Experience', 'Portfolio', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={(e) => scrollToSection(e, item.toLowerCase())}
                className="block text-xl font-medium hover:text-blue-500 transition-colors"
              >
                {item}
              </a>
            ))}
            <a 
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full text-center py-4 bg-blue-600 text-white rounded-xl font-bold text-lg"
            >
              Hire Me / Start Chat
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-32 pb-20 lg:pt-52 lg:pb-36 overflow-hidden">
        <div className={`absolute top-0 right-0 -z-10 w-1/2 h-1/2 rounded-full blur-[140px] opacity-15 ${isDarkMode ? 'bg-blue-600' : 'bg-blue-400'}`}></div>
        <div className={`absolute bottom-0 left-0 -z-10 w-1/3 h-1/3 rounded-full blur-[120px] opacity-15 ${isDarkMode ? 'bg-indigo-600' : 'bg-indigo-400'}`}></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-blue-500 font-bold tracking-[0.2em] uppercase text-xs md:text-sm mb-6">Expert SEO Specialist & Digital Marketing Trainer</h2>
            <h1 className="text-4xl md:text-6xl lg:text-8xl font-black mb-10 leading-[1.1] tracking-tight">
              Scale Your Online <br />
              <span className="gradient-text">Growth with Raja Jha.</span>
            </h1>
            <p className={`max-w-3xl mx-auto text-lg md:text-2xl mb-14 font-medium leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Leading results-oriented strategies in SEO, Meta Ads, and AI-Powered Marketing for brands that demand visibility.
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8">
              <a 
                href="#services" 
                onClick={(e) => scrollToSection(e, 'services')}
                className="w-full sm:w-auto px-12 py-5 bg-blue-600 text-white rounded-full font-bold text-xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-600/40 flex items-center justify-center space-x-3 group"
              >
                <span>View My Services</span>
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </a>
              <a 
                href={whatsappLink} 
                target="_blank" 
                rel="noopener noreferrer" 
                className={`w-full sm:w-auto px-12 py-5 border-2 rounded-full font-bold text-xl transition-all ${isDarkMode ? 'border-slate-800 hover:bg-slate-900 hover:border-slate-700' : 'border-slate-200 hover:bg-slate-100'} flex items-center justify-center space-x-3`}
              >
                <MessageCircle className="w-6 h-6 text-[#25D366]" />
                <span>Hire Me / Consult</span>
              </a>
            </div>

            <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-12">
              {[
                { label: 'Students Trained', value: '400+' },
                { label: 'Years of Expertise', value: '2+' },
                { label: 'Active Lead Flow', value: '24/7' },
                { label: 'Client Growth', value: '3x Avg' }
              ].map((stat) => (
                <div key={stat.label} className="group cursor-default">
                  <p className="text-4xl md:text-5xl font-black mb-2 transition-transform group-hover:scale-110">{stat.value}</p>
                  <p className={`text-xs md:text-sm font-bold uppercase tracking-widest ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className={`py-24 lg:py-32 ${isDarkMode ? 'bg-slate-900/40' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl border-8 border-white/5">
                <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" alt="Raja Jha - SEO Expert & Digital Marketing Trainer" className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700" />
              </div>
              <div className={`absolute -bottom-8 -right-8 p-8 rounded-3xl shadow-2xl ${isDarkMode ? 'bg-slate-800' : 'bg-white'}`}>
                <div className="flex items-center space-x-5">
                  <div className="p-4 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-600/30">
                    <Award size={40} />
                  </div>
                  <div>
                    <p className="font-black text-2xl">Certified</p>
                    <p className="text-sm font-bold opacity-60 tracking-wider uppercase">SEO Expert</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">Mastering the Art of <br /><span className="text-blue-500">Digital Growth</span>.</h2>
              <p className={`text-xl mb-10 leading-relaxed font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                I am Raja Jha, a results-oriented Digital Marketing Trainer and SEO Specialist based in Siliguri. My mission is dual: building scalable online growth for brands and empowering students to forge powerful digital careers.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-12">
                {[
                  "SEO Specialist in India",
                  "Digital Marketing Trainer",
                  "AI Marketing Consultant",
                  "Performance Marketer"
                ].map((tag, i) => (
                  <div key={i} className="flex items-center space-x-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <ChevronRight className="w-4 h-4 text-blue-500" />
                    </div>
                    <span className="font-bold text-lg">{tag}</span>
                  </div>
                ))}
              </div>

              <div className="space-y-6">
                <h3 className="font-black text-xl uppercase tracking-widest text-blue-500">Professional Accolades</h3>
                <div className="flex flex-wrap gap-4">
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert.name} className={`flex items-center space-x-3 px-6 py-3 rounded-2xl border transition-all hover:-translate-y-1 ${isDarkMode ? 'border-slate-800 bg-slate-800/40' : 'border-slate-200 bg-slate-50'}`}>
                      {cert.icon}
                      <span className="text-sm font-bold">{cert.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-6">Expert Toolset</h2>
            <p className={`max-w-2xl mx-auto font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              From technical SEO audits to AI-driven content pipelines, I possess the skills to dominate the digital landscape.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-12">
            {SKILLS.map((skill) => (
              <div key={skill.name} className="group">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center space-x-4">
                    <span className="p-3 bg-blue-600/10 text-blue-500 rounded-xl group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">{skill.icon}</span>
                    <span className="font-black text-lg">{skill.name}</span>
                  </div>
                  <span className="font-black text-blue-500 text-xl">{skill.percentage}%</span>
                </div>
                <div className={`w-full h-3 rounded-full overflow-hidden ${isDarkMode ? 'bg-slate-800' : 'bg-slate-200'}`}>
                  <div 
                    className="h-full bg-blue-600 rounded-full transition-all duration-1000 ease-out shadow-[0_0_15px_rgba(37,99,235,0.4)]" 
                    style={{ width: `${skill.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`py-24 lg:py-32 ${isDarkMode ? 'bg-slate-900/40' : 'bg-slate-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-6">Conversion-Focused Services</h2>
            <p className={`max-w-2xl mx-auto text-lg font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
              Tailored solutions for businesses ready to scale and students ready to lead.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {SERVICES.map((service) => (
              <div key={service.id} className={`p-10 rounded-[2.5rem] border transition-all hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:-translate-y-3 ${isDarkMode ? 'bg-slate-950 border-slate-800 hover:border-blue-500/50' : 'bg-white border-slate-200 hover:border-blue-500/50'}`}>
                <div className="w-16 h-16 bg-blue-600 text-white rounded-[1.25rem] flex items-center justify-center mb-8 shadow-xl shadow-blue-600/20">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-black mb-5">{service.title}</h3>
                <p className={`mb-10 text-lg leading-relaxed font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                  {service.description}
                </p>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-3 text-blue-500 font-black text-lg hover:text-blue-400 transition-colors group"
                >
                  <span>{service.ctaText}</span>
                  <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-6">Professional Trajectory</h2>
            <div className="w-24 h-2 bg-blue-600 mx-auto rounded-full shadow-[0_0_20px_rgba(37,99,235,0.4)]"></div>
          </div>

          <div className="max-w-4xl mx-auto space-y-16">
            {EXPERIENCES.map((exp, index) => (
              <div key={index} className="relative pl-16 before:content-[''] before:absolute before:left-0 before:top-0 before:w-1.5 before:h-full before:bg-gradient-to-b before:from-blue-600 before:to-transparent before:rounded-full">
                <div className="absolute left-[-11px] top-0 w-7 h-7 bg-blue-600 rounded-full border-4 border-slate-950 shadow-xl shadow-blue-600/20"></div>
                <div className="mb-4 flex flex-col md:flex-row md:justify-between md:items-center">
                  <h3 className="text-3xl font-black">{exp.role}</h3>
                  <span className="text-blue-500 font-black text-lg uppercase tracking-wider">{exp.period}</span>
                </div>
                <h4 className={`text-xl font-bold mb-6 tracking-wide flex items-center space-x-3 ${isDarkMode ? 'text-slate-300' : 'text-slate-700'}`}>
                  <span>{exp.company}</span>
                  <span className="w-2 h-2 rounded-full bg-slate-500 opacity-50"></span>
                  <span className="text-sm font-medium opacity-70">Siliguri, India</span>
                </h4>
                <ul className="space-y-4">
                  {exp.description.map((item, i) => (
                    <li key={i} className={`flex items-start space-x-4 text-lg font-medium leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                      <ChevronRight className="mt-1 w-5 h-5 text-blue-500 flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className={`py-24 lg:py-32 ${isDarkMode ? 'bg-slate-900/40' : 'bg-white'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-6">High-Performance Portfolio</h2>
            <p className={`max-w-2xl mx-auto text-xl font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
              Discover how I leverage SEO and AI to generate consistent growth and visibility for diverse industries.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {PROJECTS.map((project, index) => (
              <div key={index} className={`group relative rounded-[2.5rem] overflow-hidden shadow-2xl border transition-all ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="aspect-[16/9] overflow-hidden relative">
                  <img src={project.image} alt={project.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-10">
                     <span className="text-white font-black text-lg flex items-center space-x-2">
                       <span>Explore Case Study</span>
                       <ExternalLink size={20} />
                     </span>
                  </div>
                </div>
                <div className="p-10">
                  <div className="flex justify-between items-start mb-6">
                    <span className="px-5 py-2 bg-blue-600/10 text-blue-500 text-xs font-black uppercase tracking-[0.2em] rounded-full">{project.category}</span>
                    <span className="text-3xl font-black text-blue-500 drop-shadow-sm">{project.metric}</span>
                  </div>
                  <h3 className="text-3xl font-black mb-5">{project.title}</h3>
                  <p className={`mb-8 text-lg leading-relaxed font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                    {project.description}
                  </p>
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center space-x-2 font-black text-xl hover:text-blue-500 transition-colors">
                    <span>Contact For Results</span>
                    <ArrowRight size={22} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black mb-6">Trust from Clients & Students</h2>
            <div className="w-24 h-2 bg-blue-600 mx-auto rounded-full shadow-[0_0_20px_rgba(37,99,235,0.4)]"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {TESTIMONIALS.map((testi, index) => (
              <div key={index} className={`p-10 rounded-[2.5rem] relative shadow-2xl transition-all hover:-translate-y-2 ${isDarkMode ? 'bg-slate-950 border border-slate-800' : 'bg-white border border-slate-100'}`}>
                <div className="flex items-center space-x-5 mb-8">
                  <img src={testi.avatar} alt={testi.name} className="w-16 h-16 rounded-2xl object-cover ring-4 ring-blue-500/20" />
                  <div>
                    <h4 className="font-black text-lg leading-none mb-2">{testi.name}</h4>
                    <p className="text-xs font-bold uppercase tracking-widest text-blue-500">{testi.role}</p>
                  </div>
                </div>
                <p className={`text-lg italic leading-relaxed font-medium ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>
                  "{testi.text}"
                </p>
                <div className="absolute top-10 right-10 text-blue-600/10">
                  <MessageCircle size={60} strokeWidth={1} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-24 lg:py-32 ${isDarkMode ? 'bg-slate-950' : 'bg-slate-100'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            <div>
              <h2 className="text-5xl md:text-6xl font-black mb-10 leading-tight">Ready for a <br /><span className="text-blue-500 gradient-text">Digital Audit?</span></h2>
              <p className={`text-xl mb-14 font-medium leading-relaxed ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>
                I provide free SEO audits and professional consultations to startups, agencies, and hospitality brands across India.
              </p>

              <div className="space-y-10">
                <div className="flex items-center space-x-8 group">
                  <div className="w-16 h-16 bg-blue-600/10 text-blue-500 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <Mail size={32} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest opacity-50 mb-1">Email Specialist</p>
                    <p className="text-2xl font-black">rajajha31111@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-8 group cursor-pointer" onClick={() => window.open(whatsappLink, '_blank')}>
                  <div className="w-16 h-16 bg-green-500/10 text-green-500 rounded-2xl flex items-center justify-center group-hover:bg-green-500 group-hover:text-white transition-all duration-300">
                    <MessageCircle size={32} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest opacity-50 mb-1">WhatsApp Me</p>
                    <p className="text-2xl font-black">+91 8388936500</p>
                  </div>
                </div>
                <div className="flex items-center space-x-8">
                  <div className="w-16 h-16 bg-blue-600/10 text-blue-500 rounded-2xl flex items-center justify-center">
                    <MapPin size={32} />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest opacity-50 mb-1">Office Location</p>
                    <p className="text-2xl font-black">Siliguri, West Bengal, India</p>
                  </div>
                </div>
              </div>

              <div className="mt-16 flex space-x-5">
                {[Linkedin, Instagram, Twitter, Github].map((Icon, i) => (
                  <a key={i} href="#" aria-label="Social Link" className={`p-5 rounded-2xl border transition-all ${isDarkMode ? 'border-slate-800 bg-slate-900 hover:bg-blue-600 hover:text-white hover:border-blue-500' : 'border-slate-200 bg-white hover:bg-blue-600 hover:text-white'}`}>
                    <Icon size={24} />
                  </a>
                ))}
              </div>
            </div>

            <div className={`p-12 rounded-[3rem] shadow-2xl ${isDarkMode ? 'bg-slate-900 border border-slate-800' : 'bg-white border border-slate-100'}`}>
              <h3 className="text-3xl font-black mb-10">Scale Your Business Today</h3>
              <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest mb-3 opacity-60">Full Name</label>
                    <input type="text" className={`w-full px-6 py-4 rounded-2xl border outline-none focus:ring-2 focus:ring-blue-600 transition-all text-lg ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`} placeholder="Raja Jha" />
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase tracking-widest mb-3 opacity-60">Work Email</label>
                    <input type="email" className={`w-full px-6 py-4 rounded-2xl border outline-none focus:ring-2 focus:ring-blue-600 transition-all text-lg ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`} placeholder="email@company.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest mb-3 opacity-60">Interested In</label>
                  <select className={`w-full px-6 py-4 rounded-2xl border outline-none focus:ring-2 focus:ring-blue-600 transition-all text-lg appearance-none cursor-pointer ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`}>
                    <option>Expert SEO Services</option>
                    <option>Digital Marketing Training</option>
                    <option>Meta & Google Ads Management</option>
                    <option>Website Design & Development</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-black uppercase tracking-widest mb-3 opacity-60">Project Goals</label>
                  <textarea rows={4} className={`w-full px-6 py-4 rounded-2xl border outline-none focus:ring-2 focus:ring-blue-600 transition-all text-lg ${isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'}`} placeholder="Briefly describe your business goals..."></textarea>
                </div>
                <button className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-xl hover:bg-blue-700 transition-all shadow-2xl shadow-blue-600/40 active:scale-95">
                  Request Growth Strategy
                </button>
              </form>
              <div className="mt-10 pt-10 border-t border-white/5 text-center">
                <p className="mb-6 text-sm font-bold uppercase tracking-widest opacity-60">Immediate Response Required?</p>
                <a 
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-4 px-10 py-5 bg-[#25D366] text-white rounded-2xl font-black text-xl hover:bg-[#20ba59] transition-all shadow-xl shadow-green-500/20 active:scale-95"
                >
                  <MessageCircle size={28} />
                  <span>Start Live WhatsApp Chat</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-16 border-t ${isDarkMode ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-200'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-black gradient-text mb-10 tracking-tight">Raja Jha.</h2>
          <div className="flex flex-wrap justify-center gap-10 mb-12">
            {['Home', 'About', 'Services', 'Experience', 'Portfolio', 'Contact'].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={(e) => scrollToSection(e, item.toLowerCase())} className="text-sm font-black uppercase tracking-[0.2em] opacity-60 hover:opacity-100 transition-opacity">
                {item}
              </a>
            ))}
          </div>
          <div className="w-full h-px bg-gradient-to-r from-transparent via-slate-800 to-transparent mb-10 opacity-30"></div>
          <p className="text-sm font-medium opacity-40 leading-relaxed">
            &copy; {new Date().getFullYear()} Raja Jha — Expert SEO Specialist & Trainer. <br />
            Siliguri, West Bengal, India. Built for conversions.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
