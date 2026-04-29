const About = () => (
  <section className="about-section">
    <div className="container">
      <h1>About Me</h1>
      <p className="about-intro">
        Passionate full-stack developer specializing in modern web technologies.
        Love building scalable, user-friendly applications.
      </p>
      <div className="skills-grid">
        <div className="skill-card">
          <h3>Frontend</h3>
          <ul>
            <li>React</li>
            <li>TypeScript</li>
            <li>Tailwind CSS</li>
            <li>Next.js</li>
          </ul>
        </div>
        <div className="skill-card">
          <h3>Backend</h3>
          <ul>
            <li>Node.js</li>
            <li>Express</li>
            <li>MongoDB</li>
            <li>Firebase</li>
          </ul>
        </div>
        <div className="skill-card">
          <h3>Tools</h3>
          <ul>
            <li>Git</li>
            <li>Docker</li>
            <li>Vercel</li>
            <li>Vite</li>
          </ul>
        </div>
      </div>
    </div>
  </section>
)

export default About

