// App.js - Contains all React components in a single file
import React, { useState, useEffect } from 'react';
import './App.css';

// Main App Component
function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

// Header Component with Navigation
function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={`header ${isScrolled ? 'header-scrolled' : ''}`}>
      <div className="header-container">
        <div className="header-logo">
          <a href="#home">WebDev<span>Portfolio</span></a>
        </div>
        
        <div 
          className={`menu-toggle ${isMenuOpen ? 'active' : ''}`} 
          onClick={toggleMenu}
        >
          <div className="hamburger"></div>
        </div>
        
        <nav className={`header-nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            <li className="nav-item"><a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a></li>
            <li className="nav-item"><a href="#about" onClick={() => setIsMenuOpen(false)}>About</a></li>
            <li className="nav-item"><a href="#skills" onClick={() => setIsMenuOpen(false)}>Skills</a></li>
            <li className="nav-item"><a href="#projects" onClick={() => setIsMenuOpen(false)}>Projects</a></li>
            <li className="nav-item"><a href="#education" onClick={() => setIsMenuOpen(false)}>Education</a></li>
            <li className="nav-item"><a href="#contact" onClick={() => setIsMenuOpen(false)}>Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

// Hero Section Component
function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-content">
        <div className="hero-text">
          <h1 className="hero-title">
            Hi, I'm <span className="highlight-text">Shiva Paneru</span>
          </h1>
          <div className="hero-subtitle">
            <div className="typing-effect">Web Developer</div>
          </div>
          <p className="hero-description">
            Fresher web developer passionate about creating responsive and user-friendly websites
            with modern technologies.
          </p>
          <div className="hero-buttons">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-outline">Get In Touch</a>
          </div>
        </div>
        <div className="hero-image">
          <div className="profile-circle"></div>
        </div>
      </div>
      <div className="scroll-down">
        <a href="#about">
          <div className="chevron"></div>
          <div className="chevron"></div>
          <div className="chevron"></div>
        </a>
      </div>
    </section>
  );
}

// About Section Component
function About() {
  return (
    <section id="about" className="about-section">
      <div className="section-heading">
        <h2>About Me</h2>
        <div className="heading-underline"></div>
      </div>
      
      <div className="about-content">
        <div className="about-image-container">
          <div className="about-image-placeholder"></div>
        </div>
        
        <div className="about-text-container">
          <h3>Web Development Enthusiast</h3>
          <p>
            I'm a fresh Computer Science graduate with a strong passion for web development.
            I love building beautiful, functional websites that provide great user experiences.
          </p>
          <p>
            During my studies, I focused on learning modern web technologies and best practices.
            I'm now looking for opportunities to apply my skills in a professional environment
            and continue growing as a developer.
          </p>
          
          <div className="about-details">
            <div className="detail-item">
              <span className="detail-label">Name:</span>
              <span className="detail-value">Sushma C K</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Email:</span>
              <span className="detail-value">sushmack8@gmail.com</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Degree:</span>
              <span className="detail-value">B.Tech in Computer Science</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Location:</span>
              <span className="detail-value">Bangalore, India</span>
            </div>
          </div>
          
          <a href="#contact" className="btn btn-primary">Download Resume</a>
        </div>
      </div>
    </section>
  );
}

// Skills Section Component
function Skills() {
  const frontendSkills = [
    { name: 'HTML5', percentage: 85 },
    { name: 'CSS3', percentage: 80 },
    { name: 'JavaScript', percentage: 75 },
    { name: 'React JS', percentage: 70 },
    { name: 'Bootstrap', percentage: 75 }
  ];
  
  const otherSkills = [
    { name: 'Responsive Design', percentage: 80 },
    { name: 'Git & GitHub', percentage: 65 },
    { name: 'Node.js Basics', percentage: 60 },
    { name: 'UI/UX Fundamentals', percentage: 70 },
    { name: 'Problem Solving', percentage: 75 }
  ];
  
  return (
    <section id="skills" className="skills-section">
      <div className="section-heading">
        <h2>My Skills</h2>
        <div className="heading-underline"></div>
      </div>
      
      <div className="skills-container">
        <div className="skills-category">
          <h3>Frontend Development</h3>
          <div className="skills-list">
            {frontendSkills.map((skill, index) => (
              <div className="skill-item" key={index}>
                <div className="skill-info">
                  <h4 className="skill-name">{skill.name}</h4>
                  <span className="skill-percentage">{skill.percentage}%</span>
                </div>
                <div className="skill-bar">
                  <div 
                    className="skill-progress" 
                    style={{ width: `${skill.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="skills-category">
          <h3>Other Skills</h3>
          <div className="skills-list">
            {otherSkills.map((skill, index) => (
              <div className="skill-item" key={index}>
                <div className="skill-info">
                  <h4 className="skill-name">{skill.name}</h4>
                  <span className="skill-percentage">{skill.percentage}%</span>
                </div>
                <div className="skill-bar">
                  <div 
                    className="skill-progress" 
                    style={{ width: `${skill.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// Projects Section Component
function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Personal Portfolio',
      description: 'A responsive portfolio website built with React and CSS animations.',
      tech: ['React', 'CSS', 'JavaScript'],
      image: 'project1'
    },
    {
      id: 2,
      title: 'Task Manager App',
      description: 'A simple to-do application with CRUD functionality.',
      tech: ['HTML', 'CSS', 'JavaScript', 'LocalStorage'],
      image: 'project2'
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'A weather app that fetches data from an API and displays forecasts.',
      tech: ['React', 'API Integration', 'CSS'],
      image: 'project3'
    },
    {
      id: 4,
      title: 'E-commerce Homepage',
      description: 'A responsive homepage design for an online store.',
      tech: ['HTML', 'CSS', 'Bootstrap', 'JavaScript'],
      image: 'project4'
    }
  ];
  
  return (
    <section id="projects" className="projects-section">
      <div className="section-heading">
        <h2>My Projects</h2>
        <div className="heading-underline"></div>
      </div>
      
      <div className="projects-container">
        {projects.map(project => (
          <div className="project-card" key={project.id}>
            <div className={`project-image ${project.image}`}></div>
            <div className="project-content">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <div className="project-tech">
                {project.tech.map((tech, index) => (
                  <span className="tech-badge" key={index}>{tech}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Education Section Component
function Education() {
  const education = [
    {
      id: 1,
      degree: 'Bachelor of Technology',
      field: 'Computer Science',
      institution: 'Lingrappa Degree College',
      year: '2020 - 2024',
      description: 'Studied core computer science subjects with a focus on web development technologies and programming fundamentals.'
    },
    {
      id: 2,
      course: 'Web Development Bootcamp',
      institution: 'Online Learning Platform',
      year: '2023',
      description: 'Completed an intensive web development bootcamp covering HTML, CSS, JavaScript, React, and responsive design principles.'
    },
    {
      id: 3,
      course: 'Higher Secondary Education',
      institution: 'High School Name',
      year: '2018 - 2020',
      description: 'Completed higher secondary education with a focus on mathematics and computer science.'
    }
  ];
  
  return (
    <section id="education" className="education-section">
      <div className="section-heading">
        <h2>Education & Training</h2>
        <div className="heading-underline"></div>
      </div>
      
      <div className="timeline">
        {education.map(item => (
          <div className="timeline-item" key={item.id}>
            <div className="timeline-dot"></div>
            <div className="timeline-content">
              <div className="timeline-header">
                <h3>{item.degree || item.course}</h3>
                <span className="timeline-year">{item.year}</span>
              </div>
              {item.field && <h4>{item.field}</h4>}
              <p className="timeline-institution">{item.institution}</p>
              <p className="timeline-description">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Contact Section Component
function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  
  const [formStatus, setFormStatus] = useState({
    submitted: false,
    success: false
  });
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };
  
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate form submission
    setTimeout(() => {
      setFormStatus({ submitted: true, success: true });
      setFormData({ name: '', email: '', subject: '', message: '' });
      
      // Reset status after 3 seconds
      setTimeout(() => {
        setFormStatus({ submitted: false, success: false });
      }, 3000);
    }, 1000);
  };
  
  return (
    <section id="contact" className="contact-section">
      <div className="section-heading">
        <h2>Get In Touch</h2>
        <div className="heading-underline"></div>
      </div>
      
      <div className="contact-container">
        <div className="contact-info">
          <h3>Contact Information</h3>
          <div className="contact-item">
            <div className="contact-icon1">
              <i className="fas fa-map-marker-alt"></i>
            </div>
            <div className="contact-text">
              <h4>Location</h4>
              <p>Bangalore, India</p>
            </div>
          </div>
          
          <div className="contact-item">
            <div className="contact-icon2">
              <i className="fas fa-envelope"></i>
            </div>
            <div className="contact-text">
              <h4>Email</h4>
              <p>sushmack8@gmail.com</p>
            </div>
          </div>
          
          <div className="contact-item">
            <div className="contact-icon3">
              <i className="fas fa-phone"></i>
            </div>
            <div className="contact-text">
              <h4>Phone</h4>
              <p>9845233534</p>
            </div>
          </div>
        </div>
        
        <div className="contact-form-container">
          <h3>Send Message</h3>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <input 
                type="text" 
                name="name" 
                className="form-control" 
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <input 
                type="email" 
                name="email" 
                className="form-control" 
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <input 
                type="text" 
                name="subject" 
                className="form-control" 
                placeholder="Subject"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="form-group">
              <textarea 
                name="message" 
                className="form-control" 
                placeholder="Your Message"
                value={formData.message}
                onChange={handleChange}
                rows="5" 
                required
              ></textarea>
            </div>
            
            <button type="submit" className="btn btn-primary">
              Send Message
            </button>
            
            {formStatus.submitted && (
              <div className={`form-message ${formStatus.success ? 'success' : 'error'}`}>
                {formStatus.success 
                  ? 'Your message has been sent successfully!' 
                  : 'There was an error sending your message. Please try again.'}
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}

// Footer Component
function Footer() {
  const currentYear = new Date().getFullYear();
  
  return (
    <footer className="footer">
      <div className="footer-content">
        <p className="copyright">
          &copy; {currentYear} Sushma. All rights reserved.
        </p>
        <p className="credit">
          Made with Sushma <span className="heart"> ❤</span> and Students
        </p>
      </div>
    </footer>
  );
}

export default App;
