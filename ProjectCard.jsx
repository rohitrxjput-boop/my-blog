import { Link } from 'react-router-dom'
import { ExternalLink, Github } from 'lucide-react'

const ProjectCard = ({ project }) => (
  <div className="project-card">
    <div className="card-image">
      <img src={project.image} alt={project.title} />
    </div>
    <div className="card-content">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <ul className="tech-list">
        {project.tech.map((tech, i) => (
          <li key={i}>{tech}</li>
        ))}
      </ul>
      <div className="card-actions">
        <Link to={`/project/${project.id}`} className="btn primary">
          View Details
        </Link>
        <a href={project.github} target="_blank" className="btn secondary" rel="noopener noreferrer">
          <Github size={18} /> GitHub
        </a>
      </div>
    </div>
  </div>
)

export default ProjectCard

