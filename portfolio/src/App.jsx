import './App.css'

const skills = [
  'HTML',
  'CSS',
  'JavaScript',
  'React',
  'Responsive design',
  'Git & GitHub',
]

const githubRepo = 'https://github.com/your-username/your-repository'
const linkedInUrl = 'https://www.linkedin.com/in/your-profile'
const resumeUrl = '/vivekresume_web.pdf'

const toolsPlatforms = ['VS Code', 'Figma', 'Chrome DevTools', 'Vite', 'GitHub', 'Netlify']
const programmingLanguages = ['JavaScript', 'Python', 'TypeScript']
const softSkills = ['Problem solving', 'Communication', 'Collaboration', 'Adaptability']

const experience = [
  {
    year: '2025',
    title: 'TASK (Telangana Academy for Skill and Knowledge',
    subtitle: 'Architected and deployed responsive front-end interfaces • Web Development Intern',
  },
  {
    year: 'May 2026 - Present',
    title: 'TEN ()',
    subtitle: 'Web Development Intern',
  },
]

const education = [
  {
    year: '2023 – present',
    title: 'Hyderabad Institute of Technology and Management, Hyderabad, TG',
    subtitle: 'Bachelor of Technology (Computer Science)',
  },
  {
    year: '2021 – 2023',
    title: 'Hyderabad Junior & Defence College , Kesara, TG',
    subtitle: 'Intermediate Education(SSC) with MPC',
  },
  {
    year: '2016 – 2021',
    title: 'PM SHRI Kendriya Vidyalaya, Mahabubnagar, TG',
    subtitle: 'High School(CBSE)',
  },
]

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand">Web Portfolio</div>
        <nav className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#work">Work</a>
          <a href="#contact">Contact</a>
          <a href={resumeUrl} target="_blank" rel="noreferrer">
            Resume
          </a>
          <a href="https://www.linkedin.com/in/g-sai-vivek-39533b330/" target="_blank" rel="noreferrer">
            LinkedIn 
          </a>
        </nav>
      </header>

      <main className="page-content">
        <section className="hero-section">
          <div className="hero-copy">
            <p className="eyebrow">Portfolio</p>
            <h1>Hello, I’m G Sai Vivek.</h1>
            <p className="hero-text">
              I build thoughtful, responsive React websites with clean layouts,
              polished user experience, and a strong focus on calm, modern design.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#contact">
                Get in touch
              </a>
              <a className="button secondary" href="#work">
                See experience
              </a>
              <a className="button secondary" href={resumeUrl} target="_blank" rel="noreferrer">
                View resume
              </a>
            </div>
          </div>

          <aside className="hero-panel">
            <div className="hero-card">
              <div className="hero-image-frame">
                <img className="hero-image" src="/vivek.jpeg" alt="Personal portrait" />
              </div>
              <div className="hero-tags">
                <span>Indian</span>
                <span>22nd Nov 2004</span>
              </div>
              <div className="contact-panel" id="contact">
                <h2>Contact</h2>
                <p>📍 Mahabubnagar, Telangana</p>
                <p>✉️ vivekyada231322@gmail.com</p>
                <p>📞 +91 63005 14581</p>
                <p>
                  <a href={resumeUrl} target="_blank" rel="noreferrer" className="resume-link">
                    📄 View resume
                  </a>
                </p>
              </div>
            </div>
          </aside>
        </section>

        <section className="section-grid" id="about">
          <article className="card about-card">
            <h2>About me</h2>
            <p>
              I am a Computer Science undergraduate focused on web development,
              UI design, and creating polished digital experiences. I enjoy
              turning ideas into elegant React apps with responsive layouts, nice
              typography, and intuitive interactions.
            </p>
            <p>
              I am passionate about learning new tools and building clean,
              maintainable code. My goal is to help people and businesses present
              their work with confidence through calm, accessible web design.
            </p>
            <a
              className="button secondary"
              href="https://www.linkedin.com/in/g-sai-vivek-39533b330/"
              target="_blank"
              rel="noreferrer"
            >
              linkedin.com/in/g-sai-vivek-39533b330/
            </a>
          </article>

          <article className="card skills-card" id="skills">
            <h2>Skills</h2>

            <div className="skill-group">
              <h3>Web development skills</h3>
              <div className="skill-list">
                {skills.map((skill) => (
                  <span key={skill} className="skill-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="skill-group">
              <h3>Programming languages</h3>
              <div className="skill-list">
                {programmingLanguages.map((language) => (
                  <span key={language} className="tool-pill">
                    {language}
                  </span>
                ))}
              </div>
            </div>

            <div className="skill-group">
              <h3>Tools & platforms</h3>
              <div className="tool-list">
                {toolsPlatforms.map((tool) => (
                  <span key={tool} className="skill-pill">
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            <div className="skill-group">
              <h3>Soft skills</h3>
              <div className="skill-list">
                {softSkills.map((skill) => (
                  <span key={skill} className="tool-pill">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </article>
        </section>

        <section className="section-grid project-section" id="projects">
          <article className="card project-card">
            <h2>Projects</h2>
            <p>
              Explore code samples, projects, and portfolio work in my GitHub repository.
              This is the best place to see how I structure React apps, design websites,
              and keep improving my development workflow.
            </p>
            <a
              className="button primary project-button"
              href="https://github.com/Vivek232213"
              target="_blank"
              rel="noreferrer"
            >
              Visit GitHub repository
            </a>
          </article>
        </section>

        <section className="section-grid bottom-grid" id="work">
          <article className="card experience-card">
            <h2>Experience</h2>
            <div className="timeline-list">
              {experience.map((item) => (
                <div key={item.year} className="timeline-item">
                  <span className="timeline-year">{item.year}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>

          <article className="card education-card">
            <h2>Education</h2>
            <div className="timeline-list">
              {education.map((item) => (
                <div key={item.year} className="timeline-item">
                  <span className="timeline-year">{item.year}</span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>
      <footer className="site-footer">
        <p>Built with React and Vite · Designed for a beginner-friendly web development portfolio.</p>
        <p>© 2026 G Sai Vivek · Learn React, build confidence, and keep improving.</p>
      </footer>
    </div>
  )
}

export default App
