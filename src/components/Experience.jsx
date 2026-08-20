import { experience, education } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section section--alt">
      <div className="container">
        <SectionHeading
          eyebrow="Career"
          title="Experience & education"
          description="Where I've worked, and the degrees behind the code."
        />

        {/* -------- Work timeline -------- */}
        <div className="timeline">
          {experience.map((job, i) => (
            <Reveal key={`${job.company}-${job.role}`} delay={i * 100} className="timeline__item">
              <span className="timeline__dot" aria-hidden="true" />
              <div className="timeline__card">
                {/* Period badge is hidden until a date is filled in (see portfolio.js) */}
                {job.period && <span className="timeline__period">{job.period}</span>}
                <h3 className="timeline__role">{job.role}</h3>
                <p className="timeline__company">{job.company}</p>
                <ul className="timeline__points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* -------- Education -------- */}
        <h3 className="education__heading">Education</h3>
        <div className="education__grid">
          {education.map((item, i) => (
            <Reveal key={item.degree} delay={i * 100} className="education-card">
              <span className="education-card__period">{item.period}</span>
              <h4 className="education-card__degree">{item.degree}</h4>
              <p className="education-card__school">{item.school}</p>
              {item.detail && <p className="education-card__detail">{item.detail}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
