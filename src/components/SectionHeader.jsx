import { motion } from 'framer-motion';

export default function SectionHeader({ title, subtitle, accent = 'teal' }) {
  const accentColor = accent === 'violet' ? 'var(--color-violet)' : 'var(--color-accent)';

  return (
    <motion.div
      className="text-center mb-16"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <h2 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
        <span className="bg-gradient-to-r from-text-primary to-text-secondary bg-clip-text text-transparent">
          {title}
        </span>
      </h2>
      <div className="flex items-center justify-center gap-4 mb-6">
        <div className="h-px w-10 md:w-14" style={{ background: `linear-gradient(to right, transparent, ${accentColor})` }} />
        <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: accentColor, boxShadow: `0 0 10px ${accentColor}` }} />
        <div className="h-px w-10 md:w-14" style={{ background: `linear-gradient(to left, transparent, ${accentColor})` }} />
      </div>
      {subtitle && (
        <p className="text-text-muted font-body text-sm md:text-base max-w-md mx-auto">{subtitle}</p>
      )}
    </motion.div>
  );
}
