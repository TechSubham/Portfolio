import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="section" id="experience" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Experience
        </motion.h2>

        <div style={{ position: 'relative', paddingLeft: '2.25rem' }}>
          {/* Timeline spine */}
          <div
            style={{
              position: 'absolute',
              left: '5px',
              top: '8px',
              bottom: '8px',
              width: '1px',
              background:
                'linear-gradient(to bottom, var(--accent) 0%, var(--graphite) 12%, var(--graphite) 88%, transparent 100%)',
              opacity: 0.5,
            }}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                style={{ position: 'relative' }}
                initial={shouldReduceMotion ? {} : { opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              >
                {/* Timeline node */}
                <div
                  style={{
                    position: 'absolute',
                    left: '-2.25rem',
                    top: '1.6rem',
                    width: '11px',
                    height: '11px',
                    borderRadius: '50%',
                    background: i === 0 ? 'var(--accent)' : 'var(--carbon)',
                    border: `2px solid ${i === 0 ? 'var(--accent)' : 'var(--graphite)'}`,
                    boxShadow: i === 0 ? '0 0 12px var(--accent-glow)' : 'none',
                    zIndex: 2,
                  }}
                />

                <motion.div
                  className="card"
                  style={{
                    display: 'flex',
                    flexDirection: 'row',
                    flexWrap: 'wrap',
                    gap: '1.5rem',
                    alignItems: 'flex-start',
                    position: 'relative',
                    overflow: 'hidden',
                    border: '1px solid var(--graphite)',
                    transition: 'border-color 0.3s ease',
                  }}
                  whileHover={
                    shouldReduceMotion
                      ? {}
                      : { y: -3, borderColor: 'var(--accent)', transition: { duration: 0.25 } }
                  }
                >
                  {/* Subtle background glow */}
                  <div
                    style={{
                      position: 'absolute',
                      top: 0,
                      right: 0,
                      width: '150px',
                      height: '150px',
                      background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)',
                      zIndex: 0,
                      pointerEvents: 'none',
                    }}
                  />

                  {exp.logo && (
                    <div
                      style={{
                        flexShrink: 0,
                        width: '72px',
                        height: '72px',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--graphite)',
                        background: 'var(--carbon)',
                        padding: '8px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 1,
                      }}
                    >
                      <img
                        src={exp.logo}
                        alt={`${exp.company} logo`}
                        style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                      />
                    </div>
                  )}

                  <div style={{ flex: '1 1 300px', zIndex: 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        flexWrap: 'wrap',
                        gap: '1rem',
                        marginBottom: '1.25rem',
                      }}
                    >
                      <div>
                        <div
                          style={{
                            fontFamily: 'var(--font-mono, monospace)',
                            fontSize: '0.75rem',
                            letterSpacing: '0.08em',
                            textTransform: 'uppercase',
                            color: 'var(--accent)',
                            marginBottom: '0.4rem',
                          }}
                        >
                          {exp.period}
                        </div>
                        <h3
                          style={{
                            fontSize: '1.35rem',
                            fontWeight: 700,
                            marginBottom: '0.25rem',
                            color: 'var(--chalk)',
                          }}
                        >
                          {exp.role}
                        </h3>
                        <div style={{ fontSize: '1.05rem', color: 'var(--chalk)', fontWeight: 600 }}>
                          {exp.company}{' '}
                          <span style={{ color: 'var(--ash)', fontWeight: 400 }}>• {exp.location}</span>
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
                      {exp.bullets.map((bullet, j) => (
                        <p
                          key={j}
                          className="opensource-highlight"
                          style={{ fontSize: '0.95rem', marginBottom: 0, color: 'var(--ash)' }}
                        >
                          {bullet}
                        </p>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}