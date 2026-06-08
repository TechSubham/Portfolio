import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiCode, FiServer, FiCloud } from 'react-icons/fi';
import { services } from '../data/portfolioData';

const iconMap = {
  code: FiCode,
  server: FiServer,
  cloud: FiCloud,
};

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="section" id="services" ref={ref}>
      <div className="container">
        <motion.h2
          className="section-title"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          Services
        </motion.h2>

        <div className="services-grid">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon];
            return (
              <motion.div
                key={service.id}
                className="card service-card"
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6, type: 'spring', stiffness: 100, damping: 20 }}
                whileHover={{ y: -4 }}
              >
                <div className="service-icon">
                  {Icon && <Icon size={24} />}
                </div>
                <h3 className="service-title">{service.title}</h3>
                <p className="service-desc">{service.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
