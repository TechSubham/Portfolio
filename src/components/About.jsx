import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { personalInfo, education, openSource } from '../data/portfolioData';

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="section" id="about" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          About Me
        </motion.h2>

        <div className="about-grid">
          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3>
              A developer who builds things that{' '}
              <span className="accent">matter</span>
            </h3>
            <p>
              I am a Computer Science undergraduate at Netaji Subhas University of
              Technology, driven by a passion for building scalable, real-world
              applications. My work spans full-stack web development, cybersecurity
              tooling, and machine learning — always with a focus on clean
              architecture and practical impact.
            </p>
            <p>
              Beyond personal projects, I actively contribute to open-source
              software, having merged pull requests into Plone CMS — a project
              with 10,000+ contributors serving 50,000+ users globally.
            </p>

            <div className="card opensource-card">
              <div className="opensource-title">
                <span className="accent">Open Source</span> — {openSource.project}
              </div>
              {openSource.highlights.map((h, i) => (
                <p key={i} className="opensource-highlight">{h}</p>
              ))}
              <span className="badge" style={{ marginTop: '0.75rem' }}>{openSource.period}</span>
            </div>
          </motion.div>

          <motion.div
            className="about-education"
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 style={{ marginBottom: '1rem' }}>Education</h3>
            {education.map((edu, i) => (
              <motion.div
                key={edu.institution}
                className="card edu-item"
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.4 + i * 0.15, duration: 0.5 }}
              >
                <div className="edu-institution">{edu.institution}</div>
                <div className="edu-degree">{edu.degree}</div>
                <div className="edu-period">{edu.period}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
