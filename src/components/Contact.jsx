import { useState } from 'react'
import { site, contact } from '../data/portfolio.js'
import { socialIcons, IconMail, IconPin, IconSend, IconDownload, IconPhone } from './Icons.jsx'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import './Contact.css'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  // Opens the visitor's mail app with the message pre-filled.
  // To receive messages without opening a mail app, connect a free form
  // service instead. See the README ("Contact form" section).
  const handleSubmit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n- ${form.name} (${form.email})`)
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  return (
    <section id="contact" className="section section--alt">
      <div className="container">
        <SectionHeading
          center
          eyebrow="Contact"
          title={contact.heading}
          description={contact.description}
        />

        <div className="contact__grid">
          {/* -------- Left: contact info -------- */}
          <Reveal className="contact__info">
            <a className="contact__card" href={`mailto:${site.email}`}>
              <span className="contact__icon">
                <IconMail size={20} />
              </span>
              <div>
                <p className="contact__label">Email</p>
                <p className="contact__value">{site.email}</p>
              </div>
            </a>

            {site.phone && (
              <a className="contact__card" href={`tel:${site.phone.replace(/\s/g, '')}`}>
                <span className="contact__icon">
                  <IconPhone size={20} />
                </span>
                <div>
                  <p className="contact__label">Phone</p>
                  <p className="contact__value">{site.phone}</p>
                </div>
              </a>
            )}

            <div className="contact__card">
              <span className="contact__icon">
                <IconPin size={20} />
              </span>
              <div>
                <p className="contact__label">Location</p>
                <p className="contact__value">{site.location}</p>
              </div>
            </div>

            {site.resumeUrl && (
              <a className="contact__card" href={site.resumeUrl} target="_blank" rel="noreferrer">
                <span className="contact__icon">
                  <IconDownload size={20} />
                </span>
                <div>
                  <p className="contact__label">Resume</p>
                  <p className="contact__value">Download my CV</p>
                </div>
              </a>
            )}

            <div className="contact__socials">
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
          </Reveal>

          {/* -------- Right: message form -------- */}
          <Reveal delay={100} className="contact__form-wrap">
            <form className="contact__form" onSubmit={handleSubmit}>
              <div className="contact__field">
                <label htmlFor="name">Your name</label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                />
              </div>

              <div className="contact__field">
                <label htmlFor="email">Your email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="john@example.com"
                  value={form.email}
                  onChange={handleChange}
                />
              </div>

              <div className="contact__field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows="6"
                  required
                  placeholder="Tell me about your project..."
                  value={form.message}
                  onChange={handleChange}
                />
              </div>

              <button type="submit" className="btn btn--primary contact__submit">
                Send Message <IconSend size={16} />
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
