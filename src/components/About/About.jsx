import { motion } from 'framer-motion'
import './About.css'

const bioParagraphs = [
  "I'm naturally drawn to understanding how things work — especially complex systems and the people who use them. I enjoy breaking problems down, asking the right questions, and shaping ideas into experiences that feel simple, intentional, and easy to use.",
  "My path into product design grew from a curiosity about how digital products are built. What started as interest in interfaces gradually evolved into a deeper appreciation for how design influences usability, clarity, and the overall experience of a product. That curiosity became a commitment to designing products that don't just look good — but work well for the people who rely on them.",
  "Today I work as a product designer on web and mobile experiences for complex digital products. I focus on structuring workflows, dashboards, and scalable systems — working closely with engineers to ensure designs are practical, buildable, and grounded in real-world constraints. My approach is design-led but informed by how products are actually implemented.",
  "For me, great products are simple, meaningful, and built with intention. I care deeply about clarity, usability, and the small details that make an experience feel considered and reliable — especially in products where users need to make decisions, stay focused, or trust the system they're interacting with.",
  "Outside of work, I enjoy music and films with strong storytelling — sounds and stories that feel intentional and emotionally resonant. I also enjoy dramas, webtoons, and exploring stories in different formats. Anything that sparks curiosity or creates a meaningful connection.",
]

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container about__container">
        <div className="about__image-col">
          <motion.div
            className="about__image"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="about__monogram">AA</span>
          </motion.div>

          <motion.div
            className="about__badge"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <span className="about__badge-dot" />
            Available for freelance work
          </motion.div>

          <a
            href="#"
            className="about__resume-link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Download Resume &rarr;
          </a>
        </div>

        <div className="about__text-col">
          <motion.div
            className="about__header"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="label about__label">About</span>
            <h2 className="about__heading">Designer. Builder. Problem solver.</h2>
          </motion.div>

          {bioParagraphs.map((text, i) => (
            <motion.p
              key={i}
              className="about__paragraph"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.12, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {text}
            </motion.p>
          ))}
        </div>
      </div>
    </section>
  )
}
