import { BrowserRouter as Router, Routes, Route, useParams } from 'react-router-dom'
import ProjectCard from './components/ProjectCard'
import Header from './components/Header'
import Footer from './components/Footer'
import About from './components/About'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

// Enhanced mock projects with varied images
const projects = [
  {
    id: 1,
    title: 'Advanced E-Commerce Platform',
    description: 'Scalable shopping cart with payment integration, admin panel, and real-time inventory.',
    tech: ['React 19', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind'],
    image: heroImg,
    github: 'https://github.com/username/ecommerce',
    live: 'https://ecommerce-portfolio.vercel.app'
  },
  {
    id: 2,
    title: 'Real-Time Task Manager',
    description: 'Collaborative todo app with drag & drop, Firebase sync, and PWA support.',
    tech: ['React', 'Firebase', 'Framer Motion', 'Vite'],
    image: reactLogo,
    github: 'https://github.com/username/task-manager',
    live: 'https://tasks-portfolio.vercel.app'
  },
  {
    id: 3,
    title: 'Interactive Weather Dashboard',
    description: 'Dynamic weather app with forecasts, charts, and location-based data.',
    tech: ['React', 'Chart.js', 'OpenWeatherMap API', 'CSS Grid'],
    image: viteLogo,
    github: 'https://github.com/username/weather-dashboard',
    live: 'https://weather-portfolio.vercel.app'
  },
  {
    id: 4,
    title: 'Modern Chat Application',
    description: 'Real-time messaging with Socket.io, typing indicators, and file sharing.',
    tech: ['React', 'Socket.io', 'Express', 'TypeScript'],
    image: heroImg,
    github: 'https://github.com/username/chat-app',
    live: 'https://chat-portfolio.vercel.app'
  }
]

// Enhanced Project Detail
function ProjectDetail({ projects }) {
  const { id } = useParams()
  const project = projects.find(p => p.id === parseInt(id))
  if (!project) return <div className="container"><h2>Project Not Found</h2></div>

  return (
    <div className="project-detail-page">
      <div className="container">
        <a href="/" className="back-btn">← Back to Home</a>
        <div className="detail-content">
          <img src={project.image} alt={project.title} className="detail-image" />
          <div className="detail-text">
            <h1>{project.title}</h1>
            <p className="detail-desc">{project.description}</p>
            <div className="detail-tech">
              <h3>Tech Stack</h3>
              <ul>
                {project.tech.map((tech, index) => (
                  <li key={index}>{tech}</li>
                ))}
              </ul>
            </div>
            <div className="detail-links">
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn github">
                GitHub
              </a>
              <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn live">
                Live Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// Home Page
function Home({ projects }) {
  const featured = projects.slice(0, 2)

  return (
    <>
      <section className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Welcome to My Portfolio</h1>
          <p className="hero-subtitle">Crafting pixel-perfect web experiences with cutting-edge technologies</p>
          <a href="#projects" className="cta-btn">Explore Projects</a>
        </div>
      </section>
      <section id="projects" className="projects-section">
        <div className="container">
          <h2 className="section-title">Featured Projects</h2>
          <div className="projects-grid">
            {featured.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

// Projects Page
function ProjectsPage({ projects }) {
  return (
    <section className="projects-section">
      <div className="container">
        <h1 className="section-title">All Projects</h1>
        <div className="projects-grid">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>
    )
}

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<Home projects={projects} />} />
            <Route path="/projects" element={<ProjectsPage projects={projects} />} />
            <Route path="/about" element={<About />} />
            <Route path="/project/:id" element={<ProjectDetail projects={projects} />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  )
}

export default App

