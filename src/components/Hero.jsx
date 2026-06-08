import { motion } from 'framer-motion';
import { FiGithub, FiArrowDown } from 'react-icons/fi';
import { personalInfo } from '../data/portfolioData';
import profileImage from '../assets/subham_pf.jpeg';

export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="container">
        <div className="hero-grid">
          <motion.div
            className="hero-image-wrapper"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: 'spring', stiffness: 100, damping: 20 }}
          >
            <motion.div
              className="hero-avatar"
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            >
              <img src={profileImage} alt={`${personalInfo.name} ${personalInfo.lastName}`} />
            </motion.div>
            <div className="hero-avatar-glow" />
          </motion.div>

          <motion.div
            className="hero-content"
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, type: 'spring', stiffness: 100, damping: 20 }}
          >
            <p className="hero-tagline">{personalInfo.tagline}</p>
            <h1 className="hero-title">{personalInfo.title}</h1>
            <p className="hero-bio">{personalInfo.bio}</p>
            <div className="hero-buttons">
              <a href="#projects" className="btn-primary" onClick={(e) => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
                Show Projects
                <FiArrowDown />
              </a>
              <a href="#about" className="btn-primary" onClick={(e) => { e.preventDefault(); document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' }); }}>
                About Me
                <FiArrowDown />
              </a>
              <a href={personalInfo.github} className="btn-ghost" target="_blank" rel="noopener noreferrer">
                <FiGithub />
                GitHub
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
