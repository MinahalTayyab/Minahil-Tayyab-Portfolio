import Reveal from './Reveal.jsx'

// Shared heading used at the top of every section.
// eyebrow = small uppercase label, title = big heading, description = optional text.
// highlight = word inside the title to render with the gradient accent style.
export default function SectionHeading({ eyebrow, title, description, center = false, highlight = '' }) {
  // Wraps the highlighted word(s) in a styled span.
  const renderTitle = (text) => {
    if (!highlight) return text
    const parts = text.split(highlight)
    return parts.map((part, i) => (
      <span key={i}>
        {part}
        {i < parts.length - 1 && (
          <span className="section-heading__highlight">{highlight}</span>
        )}
      </span>
    ))
  }

  return (
    <Reveal>
      <div className={`section-heading ${center ? 'section-heading--center' : ''}`}>
        <span className="section-heading__eyebrow">{eyebrow}</span>
        <h2 className="section-heading__title">{renderTitle(title)}</h2>
        {description && <p className="section-heading__description">{description}</p>}
      </div>
    </Reveal>
  )
}
