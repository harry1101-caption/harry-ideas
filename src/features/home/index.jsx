import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Monitor, Smartphone, Code2, Zap, Layers } from 'lucide-react'
import { ideas } from './mockData'

const categoryConfig = {
  Mobile: {
    icon: Smartphone,
    className: 'bg-blue-500/15 text-blue-300 border border-blue-400/25',
  },
  Web: {
    icon: Monitor,
    className: 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/25',
  },
}

function CategoryBadge({ category }) {
  const config = categoryConfig[category] ?? {
    icon: Monitor,
    className: 'bg-white/10 text-white/60 border border-white/15',
  }
  const Icon = config.icon
  return (
    <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full ${config.className}`}>
      <Icon size={11} />
      {category}
    </span>
  )
}

function IdeaCard({ idea, index }) {
  return (
    <Link to={idea.route ?? '#'} style={{ textDecoration: 'none' }}>
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: index * 0.07 }}
        whileHover={{ y: -4, boxShadow: '0 16px 40px rgba(139,92,246,0.18)' }}
        className="rounded-2xl overflow-hidden bg-white border border-gray-100 cursor-pointer"
        style={{ boxShadow: '0 2px 8px rgba(0,0,0,0.06)' }}
      >
        <div className="w-full h-44 overflow-hidden bg-violet-50">
          <img
            src={idea.image}
            alt={idea.featureName}
            className="w-full h-full object-fill"
            onError={(e) => {
              e.target.style.display = 'none'
            }}
          />
        </div>
        <div className="px-4 py-3 flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium uppercase tracking-wide">
              {idea.featureName}
            </p>
            <CategoryBadge category={idea.category} />
          </div>
          <p className="text-sm text-left font-semibold text-gray-800">{idea.appName}</p>
        </div>
      </motion.div>
    </Link>
  )
}

// ── Circuit canvas ──────────────────────────────────────────────────────────

function TechCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let animId
    let t = 0

    // Node grid
    const COLS = 14
    const ROWS = 7
    let nodes = []
    let edges = []
    let packets = []

    const buildGrid = () => {
      const W = canvas.width
      const H = canvas.height
      nodes = []
      edges = []

      // Add slight random jitter to each node position for organic look
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const jx = (Math.random() - 0.5) * (W / COLS) * 0.35
          const jy = (Math.random() - 0.5) * (H / ROWS) * 0.35
          nodes.push({
            x: (c / (COLS - 1)) * W + jx,
            y: (r / (ROWS - 1)) * H + jy,
            pulseAge: Math.random() * 200, // stagger initial pulses
            pulseInterval: 120 + Math.random() * 180,
            isCyan: Math.random() < 0.25,
            size: 1.2 + Math.random() * 1.2,
          })
        }
      }

      // Horizontal + vertical connections
      for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
          const i = r * COLS + c
          if (c < COLS - 1) edges.push([i, i + 1])
          if (r < ROWS - 1) edges.push([i, i + COLS])
          // Some diagonal connections for tech-circuit feel
          if (c < COLS - 1 && r < ROWS - 1 && Math.random() < 0.18) {
            edges.push([i, i + COLS + 1])
          }
        }
      }

      // Data packets travelling along edges
      packets = Array.from({ length: 28 }, () => randomPacket())
    }

    const randomPacket = () => ({
      edgeIdx: Math.floor(Math.random() * edges.length),
      t: Math.random(),
      speed: 0.004 + Math.random() * 0.006,
      cyan: Math.random() < 0.4,
    })

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
      buildGrid()
    }
    resize()
    window.addEventListener('resize', resize)

    const draw = () => {
      t++
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // ── draw edges ──────────────────────────────────────
      for (const [a, b] of edges) {
        const na = nodes[a], nb = nodes[b]
        const grad = ctx.createLinearGradient(na.x, na.y, nb.x, nb.y)
        grad.addColorStop(0, 'rgba(139,92,246,0.12)')
        grad.addColorStop(0.5, 'rgba(99,60,220,0.2)')
        grad.addColorStop(1, 'rgba(139,92,246,0.12)')
        ctx.beginPath()
        ctx.moveTo(na.x, na.y)
        ctx.lineTo(nb.x, nb.y)
        ctx.strokeStyle = grad
        ctx.lineWidth = 0.7
        ctx.stroke()
      }

      // ── draw pulsing nodes ───────────────────────────────
      for (const node of nodes) {
        node.pulseAge++
        const phase = (node.pulseAge % node.pulseInterval) / node.pulseInterval
        const color = node.isCyan ? '6,182,212' : '139,92,246'

        // Expanding ring
        if (phase < 0.6) {
          const ringR = phase * 28
          const ringAlpha = (1 - phase / 0.6) * 0.35
          ctx.beginPath()
          ctx.arc(node.x, node.y, ringR, 0, Math.PI * 2)
          ctx.strokeStyle = `rgba(${color},${ringAlpha})`
          ctx.lineWidth = 1
          ctx.stroke()
        }

        // Core glow
        const coreAlpha = 0.5 + Math.sin(t * 0.03 + node.pulseAge * 0.1) * 0.2
        const grd = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, node.size * 3)
        grd.addColorStop(0, `rgba(${color},${coreAlpha})`)
        grd.addColorStop(1, `rgba(${color},0)`)
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.size * 3, 0, Math.PI * 2)
        ctx.fillStyle = grd
        ctx.fill()

        // Dot center
        ctx.beginPath()
        ctx.arc(node.x, node.y, node.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${color},${coreAlpha + 0.2})`
        ctx.fill()
      }

      // ── draw data packets ────────────────────────────────
      for (const pk of packets) {
        if (edges.length === 0) continue
        const [a, b] = edges[pk.edgeIdx]
        if (!nodes[a] || !nodes[b]) continue
        const na = nodes[a], nb = nodes[b]
        const x = na.x + (nb.x - na.x) * pk.t
        const y = na.y + (nb.y - na.y) * pk.t
        const color = pk.cyan ? '6,182,212' : '167,139,250'

        // Tail
        const tailX = na.x + (nb.x - na.x) * Math.max(0, pk.t - 0.12)
        const tailY = na.y + (nb.y - na.y) * Math.max(0, pk.t - 0.12)
        const trail = ctx.createLinearGradient(tailX, tailY, x, y)
        trail.addColorStop(0, `rgba(${color},0)`)
        trail.addColorStop(1, `rgba(${color},0.8)`)
        ctx.beginPath()
        ctx.moveTo(tailX, tailY)
        ctx.lineTo(x, y)
        ctx.strokeStyle = trail
        ctx.lineWidth = 1.5
        ctx.stroke()

        // Head dot
        ctx.beginPath()
        ctx.arc(x, y, 2, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${color},1)`
        ctx.fill()

        pk.t += pk.speed
        if (pk.t > 1) {
          const next = randomPacket()
          pk.edgeIdx = next.edgeIdx
          pk.t = 0
          pk.speed = next.speed
          pk.cyan = next.cyan
        }
      }

      // ── ambient scan line ────────────────────────────────
      const scanY = (t * 0.6) % canvas.height
      const scanGrad = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40)
      scanGrad.addColorStop(0, 'rgba(139,92,246,0)')
      scanGrad.addColorStop(0.5, 'rgba(139,92,246,0.04)')
      scanGrad.addColorStop(1, 'rgba(139,92,246,0)')
      ctx.fillStyle = scanGrad
      ctx.fillRect(0, scanY - 40, canvas.width, 80)

      animId = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ pointerEvents: 'none' }}
    />
  )
}

// ── Stats bar ───────────────────────────────────────────────────────────────

const mobileCount = ideas.filter(i => i.category === 'Mobile').length
const webCount = ideas.filter(i => i.category === 'Web').length

const stats = [
  { icon: Layers, label: 'Total Ideas', value: ideas.length },
  { icon: Smartphone, label: 'Mobile', value: mobileCount },
  { icon: Monitor, label: 'Web', value: webCount },
]

// ── Home ────────────────────────────────────────────────────────────────────

export default function Home() {
  return (
    <div className="min-h-screen" style={{ background: '#07091a' }}>

      {/* Hero */}
      <div
        className="relative overflow-hidden px-6 py-24"
        style={{
          background: 'linear-gradient(135deg, #07091a 0%, #0d0b2e 40%, #0a1020 100%)',
          borderBottom: '1px solid rgba(139,92,246,0.15)',
        }}
      >
        {/* Canvas layer */}
        <TechCanvas />

        {/* Radial glow from center */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 70% 55% at 50% 45%, rgba(109,40,217,0.18) 0%, transparent 70%)',
          }}
        />

        {/* Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center">

          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-2 mb-6"
          >
            <span
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
              style={{
                background: 'rgba(139,92,246,0.15)',
                border: '1px solid rgba(139,92,246,0.35)',
                color: '#c4b5fd',
                letterSpacing: '0.05em',
              }}
            >
              <Code2 size={12} />
              PRODUCT BUILDER
            </span>
            <span
              className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full"
              style={{
                background: 'rgba(6,182,212,0.1)',
                border: '1px solid rgba(6,182,212,0.25)',
                color: '#67e8f9',
                letterSpacing: '0.05em',
              }}
            >
              <Zap size={11} />
              ISSUE SOLVING
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-6xl font-bold tracking-tight mb-5 leading-tight"
            style={{
              background: 'linear-gradient(135deg, #f5f3ff 0%, #c4b5fd 50%, #818cf8 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            100 Ideas Challenge
          </motion.h1>

          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base max-w-lg mx-auto leading-relaxed mb-10"
            style={{ color: 'rgba(196,181,253,0.65)' }}
          >
            Here's how I sharpen my product thining. <br/>
            Build great products with simple solution.
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="inline-flex items-center gap-px rounded-2xl overflow-hidden"
            style={{ border: '1px solid rgba(139,92,246,0.2)' }}
          >
            {stats.map(({ icon: Icon, label, value }, i) => (
              <div
                key={label}
                className="flex flex-col items-center px-8 py-4"
                style={{
                  background: i === 1
                    ? 'rgba(139,92,246,0.12)'
                    : 'rgba(255,255,255,0.03)',
                  borderRight: i < stats.length - 1 ? '1px solid rgba(139,92,246,0.15)' : 'none',
                }}
              >
                <span
                  className="text-2xl font-bold mb-0.5"
                  style={{ color: '#e9d5ff' }}
                >
                  {value}
                </span>
                <span
                  className="text-xs flex items-center gap-1"
                  style={{ color: 'rgba(196,181,253,0.5)' }}
                >
                  <Icon size={10} />
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Ideas grid */}
      <div
        className="max-w-5xl mx-auto px-6 py-14"
        style={{ background: '#07091a' }}
      >
        {ideas.length === 0 ? (
          <p className="text-center text-sm" style={{ color: 'rgba(196,181,253,0.4)' }}>
            No ideas yet — add some to mockData.js
          </p>
        ) : (
          <div className="grid grid-cols-3 gap-6">
            {ideas.map((idea, index) => (
              <IdeaCard key={idea.id} idea={idea} index={index} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
