import { BookOpen, Code2, Sparkles } from 'lucide-react'
import './ResourceCards.css'

const cards = [
  {
    title: 'Mock documentation',
    description: 'A static card list used only for UI demonstration.',
    icon: BookOpen,
  },
  {
    title: 'Component patterns',
    description: 'Each feature lives inside its own directory with local styles.',
    icon: Code2,
  },
  {
    title: 'Lucide icons',
    description: 'Icons are applied consistently across multiple features.',
    icon: Sparkles,
  },
]

function ResourceCards() {
  return (
    <section className="resource-cards-feature">
      <div className="resource-cards-header">
        <span className="eyebrow">Feature showcase</span>
        <h2>UI cards built with mock data</h2>
      </div>
      <div className="resource-card-grid">
        {cards.map(({ title, description, icon: Icon }) => (
          <article key={title} className="resource-card">
            <div className="resource-icon-wrapper">
              <Icon className="resource-icon" />
            </div>
            <div>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ResourceCards
