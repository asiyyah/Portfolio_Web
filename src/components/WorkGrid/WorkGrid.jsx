import { motion } from 'framer-motion'
import './WorkGrid.css'

const projects = [
  { id: 1, title: "Multi-Tenant Revenue Management System", tags: ["Web Design", "Web App", "UX Design"], type: "web", url: "/project", size: "large" },
  { id: 2, title: "PayUp", tags: ["Web Design", "Web App", "UX Design"], type: "web", url: "https://contra.com/p/ErlP6BU3-pay-up", size: "small" },
  { id: 3, title: "Fless Website Redesign", tags: ["Web Design", "UX Design"], type: "web", url: "https://www.getfless.com/", size: "small" },
  { id: 4, title: "DineHub", tags: ["Mobile Design", "App Design", "UX Design"], type: "mobile", url: "https://www.behance.net/gallery/197315795/DineHub-A-Real-time-Restaurant-Booking-App", size: "large" },
]

const cardVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  }),
}

export default function WorkGrid() {
  return (
    <section className="work-grid section" id="work">
      <div className="container">
        <div className="work-grid__header">
          <div>
            <span className="label work-grid__label">Selected Work</span>
            <h2 className="work-grid__heading">Projects that matter</h2>
            <p className="work-grid__subtext">Case studies across web, mobile, and product design.</p>
          </div>
          <a href="#work" className="work-grid__view-all">
            View all work &rarr;
          </a>
        </div>

        <div className="work-grid__bento">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              className={`work-grid__card work-grid__card--${project.size}`}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={cardVariants}
            >
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="work-grid__card-link"
                aria-label={`View project: ${project.title}`}
              >
                <div className={`work-grid__card-image work-grid__card-image--${project.type}`}>
                  <span className="work-grid__card-image-label">{project.type === 'web' ? 'Web App' : 'Mobile App'}</span>
                </div>
                <div className="work-grid__card-info">
                  <h3 className="work-grid__card-title">{project.title}</h3>
                  <div className="work-grid__card-tags">
                    {project.tags.map((tag) => (
                      <span key={tag} className="work-grid__card-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <span className="work-grid__card-cta">View Project &rarr;</span>
              </a>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
