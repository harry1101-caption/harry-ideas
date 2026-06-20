import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import './Hero.css'

const heroActions = [
  { label: 'Explore demo', icon: ArrowRight },
  { label: 'See features', icon: Sparkles },
]

const container = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      when: 'beforeChildren',
      staggerChildren: 0.12,
      duration: 0.5,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 14 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
}

function Hero() {
  return (
    <motion.section
      className="hero-feature"
      initial="hidden"
      animate="visible"
      variants={container}
    >
      <motion.div className="hero-copy" variants={item}>
        <span className="eyebrow">Design demo</span>
        <h1>Fast, focused feature UI</h1>
        <p>
          This feature section uses mock content and lucide icons inside a
          single, independent feature folder.
        </p>
        <div className="hero-actions">
          {heroActions.map(({ label, icon: Icon }) => (
            <motion.button
              key={label}
              type="button"
              className="hero-button"
              whileHover={{ y: -2, scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
            >
              <span>{label}</span>
              <Icon className="hero-button-icon" />
            </motion.button>
          ))}
        </div>
      </motion.div>
      <motion.div className="hero-preview" variants={item}>
        <motion.div
          className="hero-card"
          whileHover={{ y: -6, boxShadow: '0 24px 80px rgba(0,0,0,0.08)' }}
        >
          <Sparkles className="hero-card-icon" />
          <h2>Independent features</h2>
          <p>Each feature stays self-contained in the `src/features/` tree.</p>
        </motion.div>
      </motion.div>
    </motion.section>
  )
}

export default Hero
