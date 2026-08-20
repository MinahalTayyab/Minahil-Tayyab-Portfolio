import { skills, tools, certificates } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="section section--alt">
      <div className="container">
        <SectionHeading
          eyebrow="My Toolkit"
          title="Skills & technologies"
          description="The tools and technologies I work with every day."
        />

        <div className="skills__bars">
          {skills.map((skill, i) => (
            <Reveal key={skill.name} delay={i * 60}>
              <div className="skill">
                <div className="skill__header">
                  <span className="skill__name">{skill.name}</span>
                  <span className="skill__level">{skill.level}%</span>
                </div>
                <div className="skill__track">
                  {/* The width comes from the level in src/data/portfolio.js */}
                  <div className="skill__fill" style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className="skills__tools">
          <h3 className="skills__tools-title">Also comfortable with</h3>
          <div className="skills__chips">
            {tools.map((tool) => (
              <span key={tool} className="chip">
                {tool}
              </span>
            ))}
          </div>
        </Reveal>

        <Reveal className="skills__tools">
          <h3 className="skills__tools-title">Certificates</h3>
          <div className="skills__chips">
            {certificates.map((cert) => (
              <span key={cert} className="chip">
                {cert}
              </span>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
