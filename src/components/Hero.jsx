import { useEffect, useState } from 'react'
import { site, hero } from '../data/portfolio.js'
import { socialIcons } from './Icons.jsx'
import './Hero.css'

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)

  // Rotates through hero.roles every few seconds.
  useEffect(() => {
    if (hero.roles.length < 2) return
    const id = setInterval(
      () => setRoleIndex((i) => (i + 1) % hero.roles.length),
      3000,
    )
    return () => clearInterval(id)
  }, [])

  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        {/* -------- Left: introduction -------- */}
        <div className="hero__content">
          <p className="hero__greeting">{hero.greeting}</p>
          <h1 className="hero__name">{site.name}</h1>
          <h2 className="hero__role" aria-live="polite">
            <span key={roleIndex} className="hero__role-word">
              {hero.roles[roleIndex]}
            </span>
          </h2>
          <p className="hero__description">{hero.description}</p>

          <div className="hero__cta">
            <a href={hero.primaryCta.href} className="btn btn--primary">
              {hero.primaryCta.label}
            </a>
            <a href={hero.secondaryCta.href} className="btn btn--outline">
              {hero.secondaryCta.label}
            </a>
          </div>

          <div className="hero__socials">
            {site.socials.map(({ name, url }) => {
              const Icon = socialIcons[name]
              if (!Icon) return null
              return (
                <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}>
                  <Icon size={19} />
                </a>
              )
            })}
          </div>
        </div>

        {/* -------- Right: code-editor card -------- */}
        <div className="hero__code">
          <div className="hero__code-bar">
            <span className="hero__dot hero__dot--red" />
            <span className="hero__dot hero__dot--yellow" />
            <span className="hero__dot hero__dot--green" />
            <span className="hero__code-file">theme-functions.php</span>
          </div>
          <pre className="hero__code-body">{hero.codeSnippet}</pre>
        </div>
      </div>
    </section>
  )
}
