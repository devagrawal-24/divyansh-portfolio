import React, { useState, useEffect } from 'react';
import { FaUser, FaFileAlt, FaEnvelope, FaLinkedin, FaGithub, FaDownload } from 'react-icons/fa';
import { Typewriter } from 'react-simple-typewriter';
import './index.css';

const AnimatedBackground = () => {
  return (
    <div className="animated-bg">
      <div className="orb orb-1"></div>
      <div className="orb orb-2"></div>
      <div className="orb orb-3"></div>
    </div>
  );
};

function App() {
  return (
    <div className="app-container">
      <AnimatedBackground />

      <nav className="navbar">
        <a href="#about" className="nav-item"><FaUser size={16} /> About</a>
        <a href="#skills" className="nav-item"><FaFileAlt size={16} /> Skills</a>
        <a href="#projects" className="nav-item"><FaFileAlt size={16} /> Projects</a>
        <a href="#contact" className="nav-item"><FaEnvelope size={16} /> Contact</a>
      </nav>

      <section id="hero" className="hero-section section">
        <div className="hero-content">
          <div className="profile-img-container">
            {/* The user can replace the placeholder with their actual photo by dropping it in public/ folder */}
            <img 
              src="/profile.png" 
              alt="Divyansh Agarwal" 
              className="profile-img" 
              onError={(e) => { e.target.src = 'https://via.placeholder.com/200?text=Upload+profile.png' }} 
            />
          </div>
          <h1>Hey! <span className="wave">👋</span>, I'm Divyansh</h1>
          <p className="typing-text">
            <Typewriter
              words={['Full Stack Developer | B.Tech CSE 2026', 'Java & JavaScript Specialist', 'AI & Automation Enthusiast']}
              loop={true}
              cursor
              cursorStyle='|'
              typeSpeed={60}
              deleteSpeed={40}
              delaySpeed={1500}
            />
          </p>
          <div className="hero-buttons">
            <a href="https://drive.google.com/file/d/1AYU_YMpBWIfBk-sfM6AY36brOrrIIvLv/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="btn primary-btn">
              <FaDownload /> View Resume
            </a>
            <a href="#contact" className="btn secondary-btn">
              Contact Me
            </a>
          </div>
        </div>
      </section>

      <section id="about" className="section glass-panel">
        <div className="section-header">
          <FaUser className="section-icon" /> <h2>About Me</h2>
        </div>
        <div className="about-content">
          <p>
            My name is Divyansh, and I'm a passionate Full Stack Software Developer graduating with a B.Tech in CSE in 2026. 
            I specialize in solving complex problems, debugging, and developing scalable solutions using modern technologies.
          </p>
          <div className="achievements-box">
            <h3>🏆 GATE Achievements</h3>
            <div className="gate-scores">
              <div className="gate-card">
                <h4>GATE 2026</h4>
                <p>Score: <strong>708</strong></p>
                <p>Rank: <strong>1061</strong></p>
              </div>
              <div className="gate-card">
                <h4>GATE 2025</h4>
                <p>Score: <strong>648</strong></p>
                <p>Rank: <strong>2098</strong></p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className="section glass-panel">
        <div className="section-header">
          <FaFileAlt className="section-icon" /> <h2>Professional Skillset</h2>
        </div>
        <div className="skills-grid">
          <div className="skill-category">
            <h3>Languages & Frameworks</h3>
            <p>JavaScript, Java, React, Node.js, Express</p>
          </div>
          <div className="skill-category">
            <h3>Databases</h3>
            <p>MongoDB, SQL</p>
          </div>
          <div className="skill-category">
            <h3>Tools & Platforms</h3>
            <p>Git, GitHub, Figma, Canva</p>
          </div>
          <div className="skill-category">
            <h3>AI & Automation</h3>
            <p>Claude Code, ChatGPT, Codex, Antigravity, n8n</p>
          </div>
        </div>
      </section>

      <section id="projects" className="section glass-panel">
        <div className="section-header">
          <FaFileAlt className="section-icon" /> <h2>Projects</h2>
        </div>
        
        <div className="project-card">
          <div className="project-info">
            <h3 className="highlight">Hospital Management Project (MediCore)</h3>
            <p>An end-to-end management system built to streamline hospital operations, patient records, attendance, and appointments. Utilized robust REST APIs and databases for seamless data handling.</p>
          </div>
          <div className="project-images">
             {/* The user can replace the placeholders with their actual photos by dropping them in public/ folder */}
            <img src="/medi1.jpeg" alt="MediCore Dashboard" onError={(e) => { e.target.src = 'https://via.placeholder.com/400x250?text=Upload+medi1.jpeg' }} />
            <img src="/medi2.jpeg" alt="MediCore Patients" onError={(e) => { e.target.src = 'https://via.placeholder.com/400x250?text=Upload+medi2.jpeg' }} />
          </div>
        </div>

        <div className="project-card mt-4">
          <div className="project-info">
            <h3 className="highlight">Real-Time Location Tracker</h3>
            <p>A dynamic application featuring live location updates and monitoring, powered by WebSocket-based real-time communication for instant data transmission.</p>
          </div>
        </div>
      </section>

      <section id="contact" className="section glass-panel">
        <div className="section-header">
          <FaEnvelope className="section-icon" /> <h2>Get In Touch</h2>
        </div>
        <div className="contact-content text-center">
          <p>I'm currently looking for new opportunities and my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!</p>
          <p className="mt-2"><strong>Email:</strong> devagrawal093@gmail.com</p>
          <a href="mailto:devagrawal093@gmail.com" className="btn primary-btn mt-4 inline-block">
            Say Hello
          </a>
        </div>
      </section>

      <footer className="footer">
        <div>Copyright © 2026 | Designed & Developed by Divyansh Agarwal</div>
        <div className="social-links">
          <a href="https://www.linkedin.com/in/divyansh-agrawal-b9380825a/" target="_blank" rel="noopener noreferrer">
            <FaLinkedin size={24} className="social-icon" />
          </a>
          <a href="https://github.com/devagrawal-24" target="_blank" rel="noopener noreferrer">
            <FaGithub size={24} className="social-icon" />
          </a>
          <a href="mailto:devagrawal093@gmail.com">
            <FaEnvelope size={24} className="social-icon" />
          </a>
        </div>
      </footer>
    </div>
  );
}

export default App;
