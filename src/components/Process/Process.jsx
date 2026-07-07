import { motion } from 'framer-motion';
import './Process.css';

const steps = [
  { number: "01", title: "Research & Ideation", description: "Through in-depth research and collaborative ideation sessions, I uncover key insights and generate innovative concepts that directly address user needs and business goals." },
  { number: "02", title: "Design & Test", description: "I design intuitive, visually appealing interfaces and validate them through rigorous user testing, ensuring every interaction is seamless and every element resonates." },
  { number: "03", title: "Revisions", description: "I continuously refine and improve based on feedback and testing outcomes, ensuring the final product not only meets but exceeds user expectations." },
  { number: "04", title: "Handoff & Support", description: "I provide clear, detailed handoffs to development teams, ensuring all design assets and specifications are aligned for a smooth transition from design to deployment." }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: "easeOut",
    },
  },
};

const Process = () => {
  return (
    <section id="process" className="section process">
      <div className="container">
        <div className="process__header">
          <span className="label process__label">Process</span>
          <h2 className="process__heading">My Process</h2>
        </div>
        
        <motion.div 
          className="process__grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {steps.map((step, index) => (
            <motion.div 
              key={index} 
              className="process__card"
              variants={cardVariants}
            >
              <div className="process__card-number">{step.number}</div>
              <h3 className="process__card-title">{step.title}</h3>
              <p className="process__card-description">{step.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Process;
