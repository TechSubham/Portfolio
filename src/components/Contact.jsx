import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="contact-section" id="contact" ref={ref}>
      <div className="container">
        <motion.h2
          className="contact-cta"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Let's work together on your next project
        </motion.h2>

        <motion.p
          className="contact-sub"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          I'm always open to discussing new opportunities, collaborations, or
          just a friendly chat about technology.
        </motion.p>

        <motion.div
          className="contact-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <a
            href={`mailto:${personalInfo.email}`}
            className="btn-primary"
          >
            <FiMail />
            Contact Me
          </a>
        </motion.div>

        <motion.div
          className="contact-socials"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.45 }}
        >
          <a
            href={personalInfo.github}
            className="social-icon"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
          >
            <FiGithub />
          </a>
          <a
            href={personalInfo.linkedin}
            className="social-icon"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn profile"
          >
            <FiLinkedin />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="social-icon"
            aria-label="Send email"
          >
            <FiMail />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
