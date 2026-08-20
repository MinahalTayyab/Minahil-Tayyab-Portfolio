import { testimonials } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import './Testimonials.css'

export default function Testimonials() {
  return (
    <section id="testimonials" className="section section--alt">
      <div className="container">
        <SectionHeading
          center
          eyebrow="Testimonials"
          title="What clients say"
          description="Kind words from the people I've worked with."
        />

        <div className="testimonials__grid">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 100} className="testimonial">
              <span className="testimonial__mark" aria-hidden="true">
                &ldquo;
              </span>
              <blockquote className="testimonial__quote">{t.quote}</blockquote>
              <footer className="testimonial__footer">
                <span className="testimonial__avatar" aria-hidden="true">
                  {t.name.charAt(0)}
                </span>
                <div>
                  <p className="testimonial__name">{t.name}</p>
                  <p className="testimonial__role">{t.role}</p>
                </div>
              </footer>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
