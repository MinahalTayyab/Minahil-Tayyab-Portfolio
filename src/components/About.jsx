import { site, about, stats } from '../data/portfolio.js'
import { IconCheck } from './Icons.jsx'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import './About.css'

export default function About() {
  return (
    <section id="about" className="section section--alt">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          title="A WordPress developer who cares about the details"
          highlight="details"
          description="A bit about me, my background and how I work."
        />

        <div className="about__grid">
          {/* Photo (or initials placeholder until you add one) */}
          <Reveal className="about__photo-wrap">
            {about.photo ? (
              <img className="about__photo" src={about.photo} alt={site.name} />
            ) : (
              <div className="about__photo about__photo--placeholder">
                <span>{site.initials}</span>
              </div>
            )}
          </Reveal>

          <Reveal delay={100} className="about__content">
            {about.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}

            <ul className="about__highlights">
              {about.highlights.map((item) => (
                <li key={item}>
                  <span className="about__check">
                    <IconCheck size={14} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="about__extras">
              <div className="about__extra">
                <h3>Languages</h3>
                <div className="about__extra-chips">
                  {about.languages.map((lang) => (
                    <span key={lang} className="chip">
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Quick stats strip */}
        <div className="about__stats">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 100} className="about__stat">
              <span className="about__stat-value">{stat.value}</span>
              <span className="about__stat-label">{stat.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
