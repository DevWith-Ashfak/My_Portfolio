import { useRef } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { skillCategories } from '../config/data';

function SkillChip({ name, color, index }) {
  return (
    <motion.span
      className="inline-block px-5 py-2.5 rounded-full text-sm font-medium cursor-default border transition-all duration-300"
      style={{
        color,
        borderColor: `${color}30`,
        backgroundColor: `${color}08`,
      }}
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4, type: 'spring' }}
      whileHover={{
        scale: 1.08,
        backgroundColor: `${color}18`,
        borderColor: color,
        boxShadow: `0 0 20px ${color}30`,
        y: -3,
      }}
    >
      {name}
    </motion.span>
  );
}

function SkillCategory({ title, skills, color, index }) {
  return (
    <motion.div
      className="glass-panel rounded-2xl p-6 md:p-8 h-full"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <h3
        className="font-heading text-lg font-semibold mb-5 flex items-center gap-3"
        style={{ color }}
      >
        <span
          className="w-2 h-2 rounded-full inline-block"
          style={{ backgroundColor: color, boxShadow: `0 0 8px ${color}` }}
        />
        {title}
      </h3>
      <div className="flex flex-wrap gap-2.5">
        {skills.map((skill, i) => (
          <SkillChip key={skill} name={skill} color={color} index={i} />
        ))}
      </div>
    </motion.div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="relative">
      <div className="section-container">
        <SectionHeader
          title="Skills & Tools"
          subtitle="Technologies I work with daily"
          accent="teal"
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-6xl mx-auto items-stretch">
          {skillCategories.map((cat, i) => (
            <SkillCategory key={cat.title} {...cat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
