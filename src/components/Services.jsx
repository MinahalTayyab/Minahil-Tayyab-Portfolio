import { services } from '../data/portfolio.js'
import SectionHeading from './SectionHeading.jsx'
import Reveal from './Reveal.jsx'
import './Services.css'

export default function Services() {
  return (
    <section id="services" className="section section--alt">
      <div className="container">
        <SectionHeading
          center
          eyebrow="What I Do"
          title="Services I offer"
          description="Everything your WordPress site needs, from the first line of code to long-term care."
        />

        <div className="services__grid">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 3) * 100} className="service-card">
              <span className="service-card__icon" aria-hidden="true">
                {service.icon}
              </span>
              <h3 className="service-card__title">{service.title}</h3>
              <p className="service-card__description">{service.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
