import { projects } from '../data/portfolio.js'
import { IconExternal } from './Icons.jsx'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import './Projects.css'

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <SectionHeading
          center
          eyebrow="Portfolio"
          title="Selected projects"
          description="A few of the sites, stores and plugins I've built recently."
        />

        <div className="projects__grid">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 3) * 100} className="project-card">
              {/* Screenshot, or a gradient placeholder until you add one */}
              {project.image ? (
                <a
                  className="project-card__media"
                  href={project.liveUrl || '#'}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img src={project.image} alt={project.title} loading="lazy" />
                </a>
              ) : (
                <a
                  className="project-card__media project-card__media--placeholder"
                  href={project.liveUrl || '#'}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>🖥️</span>
                  <em>Add a screenshot to /public/projects</em>
                </a>
              )}

              <div className="project-card__body">
                <div className="project-card__meta">
                  <span className="chip">{project.category}</span>
                </div>
                <h3 className="project-card__title">{project.title}</h3>
                <p className="project-card__description">{project.description}</p>

                <div className="project-card__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project-card__tag">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="project-card__links">
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Live site <IconExternal size={15} />
                    </a>
                  )}
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noreferrer">
                      Code <IconExternal size={15} />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
