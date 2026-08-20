import { site } from '../data/portfolio.js'
import { socialIcons, IconArrowUp } from './Icons.jsx'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__name">{site.name}</p>
        <p className="footer__tagline">{site.tagline}</p>

        <div className="footer__socials">
          {site.socials.map(({ name, url }) => {
            const Icon = socialIcons[name]
            if (!Icon) return null
            return (
              <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name}>
                <Icon size={18} />
              </a>
            )
          })}
        </div>

        <a href="#home" className="footer__top" aria-label="Back to top">
          <IconArrowUp size={18} />
        </a>

        <p className="footer__copyright">
          © {new Date().getFullYear()} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
