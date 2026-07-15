import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { aboutText, education } from '../config/data';
import { useScrollReveal } from '../hooks/useAnimations';

function TimelineBadge({ institution, degree, period, detail, index }) {
  return (
    <motion.div
      className="relative pl-8 pb-[1mm] last:pb-0"
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.5 }}
    >
      {/* Timeline line */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-border">
        <motion.div
          className="absolute top-0 left-0 w-full bg-accent"
          initial={{ height: 0 }}
          whileInView={{ height: '100%' }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.15 + 0.3, duration: 0.6 }}
        />
      </div>

      {/* Timeline dot */}
      <motion.div
        className="absolute left-[-4px] top-1 w-[9px] h-[9px] rounded-full bg-accent"
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.15, duration: 0.3, type: 'spring' }}
        style={{ boxShadow: '0 0 12px var(--color-accent)' }}
      />

      <div className="glass-panel rounded-xl p-5 md:p-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-1 mb-2">
          <h3 className="font-heading text-lg md:text-xl font-semibold text-text-primary">
            {institution}
          </h3>
          <span className="font-heading text-xs text-accent bg-accent/10 px-3 py-1 rounded-full whitespace-nowrap">
            {period}
          </span>
        </div>
        <p className="text-text-secondary font-body text-sm md:text-base mb-1">{degree}</p>
        {detail && <p className="text-text-muted text-xs md:text-sm">{detail}</p>}
      </div>
    </motion.div>
  );
}

export default function About() {
  const [sectionRef, isInView] = useScrollReveal(0.1);

  return (
    <section id="about" className="relative gradient-mesh">
      <div className="section-container" ref={sectionRef}>
        <SectionHeader title="About Me" accent="violet" />

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start max-w-6xl mx-auto">
          {/* About text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="text-text-secondary text-base md:text-lg leading-relaxed">
              {aboutText}
            </p>

            {/* Badge row */}
            <motion.div
              className="flex flex-wrap gap-3 mt-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
            >
              {['SLIIT', 'BSc (Hons) IT', '2024–Present'].map((badge, i) => (
                <span
                  key={i}
                  className="px-4 py-1.5 rounded-full text-xs font-heading font-medium bg-violet/10 text-violet border border-violet/20"
                >
                  {badge}
                </span>
              ))}
            </motion.div>
          </motion.div>

          {/* Education timeline */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h3 className="font-heading text-xl font-semibold text-text-primary mb-8">Education</h3>
            {education.map((edu, i) => (
              <TimelineBadge key={i} {...edu} index={i} />
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
