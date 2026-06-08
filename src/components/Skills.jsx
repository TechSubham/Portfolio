import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { skills } from '../data/portfolioData';

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  const categories = Object.entries(skills);

  return (
    <section className="section" id="skills" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Tech Stack
        </motion.h2>

        <div className="skills-categories">
          {categories.map(([category, items], catIdx) => (
            <motion.div
              key={category}
              className="skill-category"
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: catIdx * 0.1, duration: 0.5 }}
            >
              <span className="skill-category-title">{category}</span>
              <div className="skill-tags">
                {items.map((skill, skillIdx) => (
                  <motion.span
                    key={skill}
                    className="badge"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: catIdx * 0.1 + skillIdx * 0.05, duration: 0.3 }}
                    whileHover={{ scale: 1.05 }}
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
