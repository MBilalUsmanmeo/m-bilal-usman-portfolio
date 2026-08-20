import "./App.css";
import profileImage from "./assets/bilal.jpeg";

function App() {
  return (
    <div className="app">

      {/* ================= NAVBAR ================= */}
      <header className="navbar">

        <a href="#home" className="brand">
          <div className="brand-image">
            <img src={profileImage} alt="M Bilal Usman" />
          </div>

          <div className="brand-info">
            <strong>M Bilal Usman</strong>
            <span>Software Engineer</span>
          </div>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>

        <a href="#contact" className="nav-contact">
          Let's Talk
        </a>

      </header>


      {/* ================= HERO ================= */}
      <main>

        <section id="home" className="hero">

          <div className="hero-container">

            <div className="hero-content">

              <div className="availability">
                <span></span>
                Available for opportunities
              </div>

              <p className="small-heading">
                HELLO, I'M
              </p>

              <h1>
                M Bilal <span>Usman</span>
              </h1>

              <h2>
                Software Engineer
                <strong>•</strong>
                Web Developer
                <strong>•</strong>
                Linux & DevOps
              </h2>

              <p className="hero-text">
                I build modern, responsive and user-friendly web
                applications with clean code, powerful functionality
                and reliable deployment solutions.
              </p>

              <div className="hero-actions">

                <a href="#projects" className="button button-primary">
                  View My Work
                  <span>→</span>
                </a>

                <a href="#contact" className="button button-secondary">
                  Contact Me
                </a>

              </div>

              <div className="technology-row">
                <span>React</span>
                <span>Node.js</span>
                <span>JavaScript</span>
                <span>Linux</span>
                <span>DevOps</span>
              </div>

            </div>


            {/* HERO IMAGE */}
            <div className="hero-visual">

              <div className="image-glow"></div>

              <div className="image-ring">

                <div className="image-container">
                  <img
                    src={profileImage}
                    alt="M Bilal Usman"
                  />
                </div>

              </div>

              <div className="floating-card card-top">
                <span>⚡</span>

                <div>
                  <strong>Clean Code</strong>
                  <small>Modern Development</small>
                </div>
              </div>

              <div className="floating-card card-bottom">
                <span>🚀</span>

                <div>
                  <strong>Full-Stack</strong>
                  <small>Development & Deployment</small>
                </div>
              </div>

            </div>

          </div>

        </section>


        {/* ================= ABOUT ================= */}
        <section id="about" className="section about">

          <div className="section-title">

            <p>GET TO KNOW ME</p>

            <h2>
              About <span>Me</span>
            </h2>

            <div></div>

          </div>


          <div className="about-grid">

            <div className="about-content">

              <h3>
                Software Engineer & Web Developer
              </h3>

              <p>
                I'm <strong>M Bilal Usman</strong>, a
                <strong> Software Engineer and Web Developer</strong>
                with a Bachelor's degree in Software Engineering.
                I am passionate about creating modern, responsive,
                and user-friendly websites and web applications
                that combine attractive design with reliable
                functionality.
              </p>

              <p>
                My technical skills include HTML, CSS, JavaScript,
                React, Node.js, Git, Linux, databases and DevOps
                technologies.
              </p>

              <p>
                Alongside web development, I have practical experience
                with Linux system administration, server management,
                deployment and DevOps practices. This gives me a
                broader understanding of how applications are
                developed, deployed and maintained in real-world
                environments.
              </p>

              <p>
                I believe in writing
                <strong> clean, efficient and maintainable code</strong>
                while focusing on performance, responsiveness,
                security and user experience.
              </p>

              <p>
                My goal is to work with local and international clients,
                build high-quality digital solutions and grow into a
                technology professional capable of delivering complete
                software solutions from development to deployment.
              </p>

              <div className="about-highlight">
                <span>✦</span>
                Let's build something meaningful together.
              </div>

            </div>


            <div className="about-cards">

              <div className="info-card">
                <div className="info-icon">🎓</div>
                <h4>Education</h4>
                <p>
                  Bachelor's in Software Engineering
                </p>
              </div>

              <div className="info-card">
                <div className="info-icon">💻</div>
                <h4>Specialization</h4>
                <p>
                  Full-Stack Web Development
                </p>
              </div>

              <div className="info-card">
                <div className="info-icon">🐧</div>
                <h4>Infrastructure</h4>
                <p>
                  Linux, Servers & DevOps
                </p>
              </div>

              <div className="info-card">
                <div className="info-icon">🌍</div>
                <h4>Availability</h4>
                <p>
                  Local & International Clients
                </p>
              </div>

            </div>

          </div>

        </section>


        {/* ================= SKILLS ================= */}
        <section id="skills" className="section skills">

          <div className="section-title">

            <p>MY EXPERTISE</p>

            <h2>
              Technical <span>Skills</span>
            </h2>

            <div></div>

          </div>


          <div className="skills-grid">

            <Skill
              icon="◈"
              title="Frontend Development"
              text="Creating responsive, accessible and modern user interfaces."
              items={[
                "HTML5",
                "CSS3",
                "JavaScript",
                "React.js",
                "Responsive Design"
              ]}
            />

            <Skill
              icon="⚙"
              title="Backend Development"
              text="Building reliable server-side applications and APIs."
              items={[
                "Node.js",
                "Express.js",
                "REST APIs",
                "Authentication",
                "API Integration"
              ]}
            />

            <Skill
              icon="▣"
              title="Databases"
              text="Designing and working with modern database systems."
              items={[
                "MySQL",
                "PostgreSQL",
                "MongoDB",
                "SQL",
                "CRUD"
              ]}
            />

            <Skill
              icon="⌘"
              title="Linux & DevOps"
              text="Managing servers and deployment environments."
              items={[
                "Linux",
                "Docker",
                "CI/CD",
                "GitHub Actions",
                "Server Administration"
              ]}
            />

            <Skill
              icon="↗"
              title="Deployment & Hosting"
              text="Deploying applications and managing production environments."
              items={[
                "Apache",
                "Nginx",
                "DNS",
                "SSL/TLS",
                "Web Hosting"
              ]}
            />

            <Skill
              icon="⌁"
              title="Development Tools"
              text="Tools used for development, testing and collaboration."
              items={[
                "Git",
                "GitHub",
                "VS Code",
                "Postman",
                "Chrome DevTools"
              ]}
            />

          </div>

        </section>


        {/* ================= PROJECTS ================= */}
        <section id="projects" className="section projects">

          <div className="section-title">

            <p>MY WORK</p>

            <h2>
              Featured <span>Projects</span>
            </h2>

            <div></div>

          </div>


          <div className="projects-grid">

            <Project
              number="01"
              title="Professional Portfolio"
              description="A modern developer portfolio designed to showcase professional skills, projects and services."
              technologies={[
                "React",
                "JavaScript",
                "CSS"
              ]}
            />

            <Project
              number="02"
              title="Business Web Application"
              description="A full-stack web application designed to solve practical business requirements with modern technology."
              technologies={[
                "React",
                "Node.js",
                "MySQL"
              ]}
            />

            <Project
              number="03"
              title="Linux Server Deployment"
              description="A practical infrastructure project involving Linux administration, web server configuration, DNS and deployment."
              technologies={[
                "Linux",
                "Apache",
                "DNS"
              ]}
            />

          </div>

        </section>


        {/* ================= CONTACT ================= */}
        <section id="contact" className="section contact">

          <div className="section-title">

            <p>LET'S CONNECT</p>

            <h2>
              Get In <span>Touch</span>
            </h2>

            <div></div>

          </div>


          <div className="contact-box">

            <div className="contact-image">

              <img
                src={profileImage}
                alt="M Bilal Usman"
              />

            </div>

            <h3>
              Have a project in mind?
            </h3>

            <p>
              I'm open to freelance opportunities, professional
              collaborations and working with local and international
              clients.
            </p>


            <div className="contact-options">

              <a
                href="mailto:mbilalusmanmeo@gmail.com"
                className="contact-option email"
              >

                <span className="contact-option-icon">
                  ✉
                </span>

                <div>
                  <small>Email</small>
                  <strong>
                    mbilalusmanmeo@gmail.com
                  </strong>
                </div>

              </a>


              <a
                href="https://wa.me/923126568755"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-option whatsapp"
              >

                <span className="contact-option-icon">
                  ☎
                </span>

                <div>
                  <small>WhatsApp</small>
                  <strong>
                    +92 312 6568755
                  </strong>
                </div>

              </a>

            </div>

          </div>
          

        </section>

      </main>


      {/* ================= FOOTER ================= */}
      <footer>

        <div className="footer-brand">

          <img
            src={profileImage}
            alt="M Bilal Usman"
          />

          <strong>
            M Bilal Usman
          </strong>

        </div>

        <p>
          Software Engineer • Web Developer • Linux & DevOps
        </p>

        <span>
          © 2026 M Bilal Usman. All Rights Reserved.
        </span>

      </footer>

    </div>
  );
}


/* ================= SKILL COMPONENT ================= */

function Skill({ icon, title, text, items }) {

  return (
    <div className="skill-card">

      <div className="skill-card-top">

        <div className="skill-icon">
          {icon}
        </div>

        <h3>{title}</h3>

      </div>

      <p>{text}</p>

      <div className="skill-tags">

        {items.map((item, index) => (
          <span key={index}>
            {item}
          </span>
        ))}

      </div>

    </div>
  );
}


/* ================= PROJECT COMPONENT ================= */

function Project({
  number,
  title,
  description,
  technologies
}) {

  return (
    <div className="project-card">

      <div className="project-number">
        {number}
      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <div className="project-tags">

        {technologies.map((technology, index) => (
          <span key={index}>
            {technology}
          </span>
        ))}

      </div>

      <div className="project-arrow">
        →
      </div>

    </div>
    
  );
}

export default App;