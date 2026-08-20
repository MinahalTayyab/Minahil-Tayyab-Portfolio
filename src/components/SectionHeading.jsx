import Reveal from './Reveal.jsx'

// Shared heading used at the top of every section.
// eyebrow = small uppercase label, title = big heading, description = optional text.
export default function SectionHeading({ eyebrow, title, description, center = false }) {
  return (
    <Reveal>
      <div className={`section-heading ${center ? 'section-heading--center' : ''}`}>
        <span className="section-heading__eyebrow">{eyebrow}</span>
        <h2 className="section-heading__title">{title}</h2>
        {description && <p className="section-heading__description">{description}</p>}
      </div>
    </Reveal>
  )
}
