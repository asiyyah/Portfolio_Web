import { motion } from 'framer-motion'
import './Tools.css'

const tools = [
  {
    name: "Figma",
    role: "Primary design tool",
    description: "Used for all UI design, prototyping, component libraries, and design systems. Every project starts and lives in Figma.",
    category: "Design",
  },
  {
    name: "Framer",
    role: "Interactive prototyping & web publishing",
    description: "Used to build high-fidelity interactive prototypes and publish production-ready portfolio sites with advanced animations.",
    category: "Design + Build",
  },
  {
    name: "HTML & CSS",
    role: "Frontend foundation",
    description: "Strong working knowledge of semantic HTML and modern CSS — including custom properties, grid, flexbox, and responsive design.",
    category: "Development",
  },
  {
    name: "JavaScript",
    role: "Interactivity & logic",
    description: "Used to add interactivity, handle state, and build dynamic UI behavior — bridging the gap between design and development.",
    category: "Development",
  },
  {
    name: "React",
    role: "Component-based UI",
    description: "Used to build scalable, reusable component systems for web applications — enabling close collaboration with engineering teams.",
    category: "Development",
  },
]

export default function Tools() {
  return (
    <section className="tools" id="tools">
      <div className="container">
        <motion.div
          className="tools__header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="label tools__label">My Toolbox</span>
          <h2 className="tools__heading">Tools I work with</h2>
          <p className="tools__subtext">The stack I reach for across design, prototyping, and development.</p>
        </motion.div>

        <div className="tools__stack">
          {tools.map((tool, i) => (
            <motion.div
              key={tool.name}
              className="tools__card-wrapper"
              style={{
                '--sticky-offset': `${100 + i * 16}px`,
                '--stack-index': i,
              }}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="tools__card">
                <div className="tools__card-top">
                  <h3 className="tools__card-name">{tool.name}</h3>
                  <span className="tools__card-category">{tool.category}</span>
                </div>
                <p className="tools__card-role">{tool.role}</p>
                <div className="tools__card-divider" />
                <p className="tools__card-desc">{tool.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
