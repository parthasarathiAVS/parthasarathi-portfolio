
import { useState } from "react";
import "./App.css";

import {
  Code2,
  BriefcaseBusiness,
  Mail,
  Award,
  Users,
  ArrowDown,
  ArrowUpRight,
  GraduationCap,
  Brain,
  Target,
  Lightbulb,
  Menu,
  X
} from "lucide-react";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const subject = encodeURIComponent(
      `Portfolio Contact from ${formData.name}`
    );

    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href =
      `mailto:sarathi1881@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">

        <a
          href="#home"
          className="logo"
          onClick={() => setMenuOpen(false)}
        >
          P<span>.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#skills" onClick={() => setMenuOpen(false)}>Skills</a>
          <a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <a href="#certifications" onClick={() => setMenuOpen(false)}>Certificates</a>
          <a href="#leadership" onClick={() => setMenuOpen(false)}>Leadership</a>
          <a href="#achievements" onClick={() => setMenuOpen(false)}>Achievements</a>
        </div>

        <a href="mailto:sarathi1881@gmail.com" className="nav-contact">
          Let's Talk <ArrowUpRight size={16} />
        </a>

      </nav>

      {/* HERO SECTION */}
      <section className="hero-section" id="home">

        <div className="hero-content">

          <div className="availability">
            <span className="status-dot"></span>
            Aspiring AI Engineer
          </div>

          <p className="welcome">HELLO, I'M</p>

          <h1>P. <span>Parthasarathi</span></h1>

          <h2>
            Building the Future with <br />
            <span>Artificial Intelligence.</span>
          </h2>

          <p className="description">
            B.Tech Artificial Intelligence & Data Science student
            passionate about Machine Learning, Computer Vision,
            Python and Full Stack Development.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

          <div className="social-links">

            <a
              href="https://github.com/parthasarathiAVS/online-election-system"
              target="_blank"
              rel="noreferrer"
            >
              <Code2 size={20} />
            </a>

            <a
              href="https://linkedin.com/in/parthasarathi-p-ai"
              target="_blank"
              rel="noreferrer"
            >
              <BriefcaseBusiness size={20} />
            </a>

            <a href="mailto:sarathi1881@gmail.com">
              <Mail size={20} />
            </a>

          </div>
        </div>

        <div className="hero-visual">

          <div className="orbit orbit-one"></div>
          <div className="orbit orbit-two"></div>

          <div className="profile-glow">
            <div className="profile-circle">PS</div>
          </div>

          <div className="floating-card card-one">
            <span>01</span>
            <p>AI & ML</p>
          </div>

          <div className="floating-card card-two">
            <span>02</span>
            <p>Python Developer</p>
          </div>

          <p className="visual-caption">
            INNOVATE · BUILD · CREATE
          </p>

        </div>

        <a href="#about" className="scroll-down">
          <ArrowDown size={17} />
          SCROLL TO EXPLORE
        </a>

      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">

        <div className="section-heading">
          <p>GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
          <div className="heading-line"></div>
        </div>

        <div className="about-grid">

          <div className="about-text">
            <h3>Passionate About Technology & Innovation</h3>

            <p>
              I am a B.Tech Artificial Intelligence and Data Science
              student at AVS College of Technology, Salem.
            </p>

            <p>
              I have completed a Diploma in Computer Science
              Engineering from Kongu Polytechnic College.
              I am interested in Artificial Intelligence,
              Machine Learning, Computer Vision and Full Stack
              Development.
            </p>

            <p>
              I enjoy developing practical technology solutions
              and continuously improving my technical skills.
            </p>

            <a href="#contact" className="primary-btn">
              Let's Connect <ArrowUpRight size={18} />
            </a>
          </div>

          <div className="about-cards">

            <div className="info-card">
              <Brain />
              <h3>AI & Machine Learning</h3>
              <p>Exploring intelligent technology solutions.</p>
            </div>

            <div className="info-card">
              <Code2 />
              <h3>Development</h3>
              <p>Building practical software applications.</p>
            </div>

            <div className="info-card">
              <Target />
              <h3>My Goal</h3>
              <p>Growing as an AI Engineer.</p>
            </div>

            <div className="info-card">
              <Lightbulb />
              <h3>Innovation</h3>
              <p>Learning and creating new ideas.</p>
            </div>

          </div>
        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="skills-section" id="skills">

        <div className="section-heading">
          <p>MY TECHNICAL EXPERTISE</p>
          <h2>Technical <span>Skills</span></h2>
          <div className="heading-line"></div>

          <p className="skills-intro">
            Technologies and tools I use to build practical solutions.
          </p>
        </div>

        <div className="skills-grid">

          <div className="skill-card">
            <div className="skill-icon">
              <Code2 />
            </div>
            <h3>Programming</h3>
            <div className="skill-tags">
              <span>Python</span>
              <span>JavaScript</span>
              <span>SQL</span>
              <span>HTML</span>
              <span>CSS</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">
              <Brain />
            </div>
            <h3>AI & Computer Vision</h3>
            <div className="skill-tags">
              <span>Machine Learning</span>
              <span>YOLO</span>
              <span>OpenCV</span>
              <span>OCR</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">
              <BriefcaseBusiness />
            </div>
            <h3>Web Technologies</h3>
            <div className="skill-tags">
              <span>React.js</span>
              <span>Node.js</span>
              <span>Flask</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">
              <Target />
            </div>
            <h3>Databases</h3>
            <div className="skill-tags">
              <span>MySQL</span>
              <span>MongoDB</span>
            </div>
          </div>

          <div className="skill-card">
            <div className="skill-icon">
              <Lightbulb />
            </div>
            <h3>Libraries & Tools</h3>
            <div className="skill-tags">
              <span>NumPy</span>
              <span>Pandas</span>
              <span>Matplotlib</span>
              <span>Git</span>
              <span>GitHub</span>
              <span>VS Code</span>
              <span>Figma</span>
              <span>Canva</span>
            </div>
          </div>

        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="projects-section" id="projects">

        <div className="section-heading">
          <p>MY RECENT WORK</p>
          <h2>Featured <span>Projects</span></h2>
          <div className="heading-line"></div>

          <p className="skills-intro">
            Practical ideas transformed into technology solutions.
          </p>
        </div>

        <div className="projects-grid">

          {/* PROJECT 1 */}
          <div className="project-card">

            <div className="project-top">
              <div className="project-icon">
                <Brain size={30} />
              </div>
              <span className="project-number">01 / AI PROJECT</span>
            </div>

            <h3>Smart Bus Gate AI System</h3>

            <p className="project-description">
              An AI-based bus entry and exit monitoring workflow
              that uses vehicle number plate recognition to identify
              buses and maintain IN/OUT records.
            </p>

            <div className="project-features">
              <span>✦ Number Plate Recognition</span>
              <span>✦ YOLO & OpenCV</span>
              <span>✦ OCR Technology</span>
              <span>✦ Database Record Management</span>
            </div>

            <div className="project-tech">
              <span>Python</span>
              <span>YOLO</span>
              <span>OpenCV</span>
              <span>OCR</span>
              <span>Flask</span>
              <span>MySQL</span>
            </div>

            <div className="project-footer">
              <span>AI / COMPUTER VISION</span>
              <span className="project-arrow">
                <ArrowUpRight size={20} />
              </span>
            </div>

          </div>

          {/* PROJECT 2 */}
          <div className="project-card">

            <div className="project-top">
              <div className="project-icon">
                <Code2 size={30} />
              </div>
              <span className="project-number">02 / WEB PROJECT</span>
            </div>

            <h3>Online Election Management System</h3>

            <p className="project-description">
              A web-based platform developed for online voting
              and election management, including authentication,
              voting and result-management features.
            </p>

            <div className="project-features">
              <span>✦ User Authentication</span>
              <span>✦ Online Voting</span>
              <span>✦ Election Management</span>
              <span>✦ Result Management</span>
            </div>

            <div className="project-tech">
              <span>React.js</span>
              <span>Node.js</span>
              <span>MySQL</span>
            </div>

            <div className="project-footer">
              <span>FULL STACK DEVELOPMENT</span>

              <a
                href="https://github.com/parthasarathiAVS/online-election-system"
                target="_blank"
                rel="noreferrer"
                className="project-arrow"
                aria-label="View GitHub Project"
              >
                <ArrowUpRight size={20} />
              </a>
            </div>

          </div>

        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section className="education-section" id="education">

        <div className="section-heading">
          <p>MY ACADEMIC JOURNEY</p>
          <h2>My <span>Education</span></h2>
          <div className="heading-line"></div>
        </div>

        <div className="education-list">

          <div className="education-card">
            <div className="education-icon">
              <GraduationCap />
            </div>

            <div>
              <span className="education-year">2025 – Present</span>
              <h3>Bachelor of Technology</h3>
              <h4>Artificial Intelligence & Data Science</h4>
              <p>AVS College of Technology, Salem, Tamil Nadu</p>
            </div>
          </div>

          <div className="education-card">
            <div className="education-icon">
              <GraduationCap />
            </div>

            <div>
              <span className="education-year">Completed 2025</span>
              <h3>Diploma</h3>
              <h4>Computer Science Engineering</h4>
              <p>Kongu Polytechnic College, Tamil Nadu</p>
            </div>
          </div>

        </div>
      </section>

      {/* CERTIFICATIONS SECTION */}
      <section className="certifications-section" id="certifications">

        <div className="section-heading">
          <p>MY LEARNING JOURNEY</p>
          <h2>My <span>Certifications</span></h2>
          <div className="heading-line"></div>

          <p className="skills-intro">
            Learning, growing and building my technical knowledge.
          </p>
        </div>

        <div className="certifications-grid">

          <div className="certificate-card">
            <div className="certificate-icon">
              <Award />
            </div>

            <span className="certificate-date">
              21 – 28 September 2026
            </span>

            <h3>Full Stack Development</h3>
            <p>One-Week Internship Programme</p>

            <div className="certificate-divider"></div>

            <span className="certificate-provider">
              Marcello Tech
            </span>
          </div>

          <div className="certificate-card">
            <div className="certificate-icon">
              <Brain />
            </div>

            <span className="certificate-date">
              Completed 1 October 2026
            </span>

            <h3>SEED-AI</h3>
            <p>Skills for Education, Employment and Digital AI</p>

            <div className="certificate-divider"></div>

            <span className="certificate-provider">
              Deakin University
            </span>
          </div>

          <div className="certificate-card">
            <div className="certificate-icon">
              <Code2 />
            </div>

            <span className="certificate-date">
              11 – 15 August 2025
            </span>

            <h3>React.js MasterClass</h3>
            <p>Five-Day MasterClass Programme</p>

            <div className="certificate-divider"></div>

            <span className="certificate-provider">
              NoviTech R&D Private Limited
            </span>
          </div>

        </div>
      </section>

      {/* HACKATHON & LEADERSHIP */}
      <section className="leadership-section" id="leadership">

        <div className="section-heading">
          <p>TEAMWORK & LEADERSHIP</p>
          <h2>Hackathon <span>Journey</span></h2>
          <div className="heading-line"></div>
        </div>

        <div className="leadership-card">

          <div className="leadership-icon">
            <Users />
          </div>

          <div className="leadership-content">
            <span className="leadership-label">
              TEAM LEADER
            </span>

            <h3>Vibe Coder Guys</h3>

            <p>
              Leading the Vibe Coder Guys team and preparing
              to participate in the Smart India Hackathon (SIH).
              Working together to explore innovative technology
              solutions and develop ideas.
            </p>

            <div className="leadership-tags">
              <span>Team Leadership</span>
              <span>Smart India Hackathon</span>
              <span>Innovation</span>
            </div>
          </div>

          <div className="leadership-decoration">
            SIH
          </div>

        </div>
      </section>

      {/* ACHIEVEMENTS SECTION */}
      <section className="achievements-section" id="achievements">

        <div className="section-heading">
          <p>MILESTONES & RECOGNITION</p>
          <h2>My <span>Achievements</span></h2>
          <div className="heading-line"></div>
        </div>

        <div className="achievements-list">

          <div className="achievement-card">
            <div className="achievement-icon">
              <Award />
            </div>

            <div className="achievement-info">
              <span>15 SEPTEMBER 2025</span>
              <h3>1st Prize – Logo Designing</h3>
              <p>
                AVS College of Technology, Salem
                <br />
                Engineer's Day – Department of Information Technology
              </p>
            </div>

            <div className="achievement-rank">
              01
            </div>
          </div>

          <div className="achievement-card">
            <div className="achievement-icon">
              <Award />
            </div>

            <div className="achievement-info">
              <span>11 AUGUST 2026</span>
              <h3>Certificate of Appreciation</h3>
              <p>
                Drug Free Tamil Nadu 2026
                <br />
                Greater Chennai Police in collaboration with
                Tamil Nadu Volunteers
              </p>
            </div>

            <div className="achievement-rank">
              02
            </div>
          </div>

          <div className="achievement-card">
            <div className="achievement-icon">
              <Brain />
            </div>

            <div className="achievement-info">
              <span>19 JULY 2026</span>
              <h3>QuizOff 2026 – India's Biggest AI Quiz</h3>
              <p>
                CampusCrew | Hosted on Unstop
                <br />
                Certificate recognizing participation among selected students.
              </p>
            </div>

            <div className="achievement-rank">
              03
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">

        <div className="section-heading">
          <p>LET'S CONNECT</p>
          <h2>Get In <span>Touch</span></h2>
          <div className="heading-line"></div>

          <p className="skills-intro">
            Have a project idea or opportunity? Let's talk!
          </p>
        </div>

        <div className="contact-grid">

          <div className="contact-info">
            <h3>Let's Work Together</h3>

            <p>
              I'm always interested in learning opportunities,
              internships, collaborations and innovative projects.
              Feel free to contact me.
            </p>

            <a href="mailto:sarathi1881@gmail.com" className="contact-item">
              <Mail />
              <div>
                <span>Email Me</span>
                <h4>sarathi1881@gmail.com</h4>
              </div>
            </a>

            <a
              href="https://github.com/parthasarathiAVS"
              target="_blank"
              rel="noreferrer"
              className="contact-item"
            >
              <Code2 />
              <div>
                <span>GitHub</span>
                <h4>View My GitHub</h4>
              </div>
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="contact-item"
            >
              <BriefcaseBusiness />
              <div>
                <span>LinkedIn</span>
                <h4>Connect With Me</h4>
              </div>
            </a>

          </div>

          <form className="contact-form" onSubmit={handleSubmit}>

            <h3>Send Me a Message</h3>

            <label>Your Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />

            <label>Your Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />

            <label>Your Message</label>
            <textarea
              placeholder="Write your message..."
              rows="5"
              required
              value={formData.message}
              onChange={(e) =>
                setFormData({ ...formData, message: e.target.value })
              }
            />

            <button type="submit" className="primary-btn">
              Send Message <ArrowUpRight size={18} />
            </button>

          </form>

        </div>
      </section>

      {/* RESUME DOWNLOAD */}
      <section className="resume-section">

        <p>WANT TO KNOW MORE ABOUT ME?</p>
        <h2>Explore My <span>Resume</span></h2>

        <a
          href="/Parthasarathi-Resume.pdf"
          download="Parthasarathi-Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="primary-btn"
        >
          Download Resume <ArrowDown size={18} />
        </a>

      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>
          Designed & Developed by <span>P. Parthasarathi</span>
        </p>
        <p>
          © {new Date().getFullYear()} All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default App;
