import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { certifications, languages, softSkills, personalInfo, socialLinks } from '../config/data';

function LanguageBar({ name, level, percentage, index }) {
  return (
    <motion.div
      className="flex flex-col gap-2"
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <div className="flex justify-between items-center">
        <span className="text-text-secondary font-body text-sm">{name}</span>
        <span className="text-text-muted text-xs">{level}</span>
      </div>
      <div className="h-2 rounded-full bg-white/5 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{
            background: `linear-gradient(90deg, var(--color-accent), var(--color-violet))`,
          }}
          initial={{ width: 0 }}
          whileInView={{ width: `${percentage}%` }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 + 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </motion.div>
  );
}

function SoftSkillChip({ name, index }) {
  const colors = ['#00E5C7', '#7B61FF', '#FF6B6B', '#FFD93D', '#6BCB77'];
  const color = colors[index % colors.length];

  return (
    <motion.span
      className="px-5 py-2.5 rounded-full text-sm font-medium border cursor-default"
      style={{
        color,
        borderColor: `${color}30`,
        backgroundColor: `${color}08`,
      }}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4, type: 'spring' }}
      whileHover={{
        scale: 1.05,
        backgroundColor: `${color}15`,
        boxShadow: `0 0 15px ${color}20`,
      }}
    >
      {name}
    </motion.span>
  );
}

export default function Extras() {
  return (
    <section id="extras" className="relative">
      <div className="section-container">
        {/* Certifications */}
        <motion.div
          className="mb-20"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <h3 className="font-heading text-3xl font-bold text-center mb-8">
            <span className="bg-gradient-to-r from-accent to-violet bg-clip-text text-transparent">
              Certifications
            </span>
          </h3>
          <div className="flex justify-center">
            {certifications.map((cert, i) => (
              <motion.a
                key={cert.name}
                href={cert.url}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-panel rounded-2xl p-6 flex items-center gap-4 max-w-sm w-full group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.02, borderColor: 'var(--color-accent)' }}
              >
                <span className="text-3xl">{cert.icon}</span>
                <div>
                  <h4 className="font-heading font-semibold text-text-primary group-hover:text-accent transition-colors">{cert.name}</h4>
                  <p className="text-text-muted text-sm">{cert.issuer}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Languages & Soft Skills */}
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Languages */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="font-heading text-2xl font-bold text-text-primary mb-6 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-accent" style={{ boxShadow: '0 0 8px var(--color-accent)' }} />
              Languages
            </h3>
            <div className="space-y-5">
              {languages.map((lang, i) => (
                <LanguageBar key={lang.name} {...lang} index={i} />
              ))}
            </div>
          </motion.div>

          {/* Soft Skills */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h3 className="font-heading text-2xl font-bold text-text-primary mb-6 flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-violet" style={{ boxShadow: '0 0 8px var(--color-violet)' }} />
              Soft Skills
            </h3>
            <div className="flex flex-wrap gap-3">
              {softSkills.map((skill, i) => (
                <SoftSkillChip key={skill} name={skill} index={i} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
