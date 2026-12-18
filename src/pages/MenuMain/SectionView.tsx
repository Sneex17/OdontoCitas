import type { Section } from './sections'

interface SectionViewProps {
  section: Section
}

// Vista genérica para las secciones que aún no tienen contenido propio.
function SectionView({ section }: SectionViewProps) {
  return (
    <section className="section-view">
      <h1>{section.label}</h1>
      <p>{section.description}</p>
    </section>
  )
}

export default SectionView
