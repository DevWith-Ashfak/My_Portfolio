import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import { projects } from '../config/data';
import { useReducedMotion } from '../hooks/useAnimations';

function TiltCard({ project, index }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [glow, setGlow] = useState({ x: 50, y: 50 });
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    setTilt({ x: rotateX, y: rotateY });
    setGlow({ x: (x / rect.width) * 100, y: (y / rect.height) * 100 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setGlow({ x: 50, y: 50 });
  };

  return (
    <motion.div
      className="h-full"
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ delay: index * 0.15, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div
        ref={cardRef}
        className="relative glass-panel rounded-2xl p-6 md:p-8 cursor-default group overflow-hidden flex flex-col h-full"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: 'transform 0.1s ease-out',
          transformStyle: 'preserve-3d',
        }}
      >
        {/* Glow effect */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at ${glow.x}% ${glow.y}%, ${project.accent}20 0%, transparent 50%)`,
          }}
        />

        {/* Border glow */}
        <div
          className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            border: `1px solid ${project.accent}40`,
            boxShadow: `0 0 30px ${project.accent}10, inset 0 0 30px ${project.accent}05`,
          }}
        />

        {/* Content */}
        <div className="relative z-10 flex flex-col flex-1" style={{ transform: 'translateZ(30px)' }}>
          {/* Type badge */}
          <div className="flex items-center gap-3 mb-4">
            <span
              className="text-xs font-heading font-medium px-3 py-1 rounded-full"
              style={{
                color: project.accent,
                backgroundColor: `${project.accent}15`,
                border: `1px solid ${project.accent}30`,
              }}
            >
              {project.type}
            </span>
            <span className="text-xs text-text-muted">{project.deployed}</span>
          </div>

          {/* Title */}
          <h3 className="font-heading text-2xl md:text-3xl font-bold text-text-primary mb-1">
            {project.title}
          </h3>
          <p className="text-text-muted font-body text-sm mb-5">{project.subtitle}</p>

          {/* Description */}
          <ul className="space-y-2 mb-6 flex-1">
            {project.description.map((desc, i) => (
              <li key={i} className="text-text-secondary text-sm md:text-base flex items-start gap-2">
                <span className="text-accent mt-1.5 flex-shrink-0">▹</span>
                {desc}
              </li>
            ))}
          </ul>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 mb-6">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="text-xs font-medium px-2.5 py-1 rounded-md bg-white/5 text-text-muted border border-white/5 hover:border-accent/30 hover:text-accent transition-all duration-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Buttons — pinned to bottom */}
          <div className="flex gap-3 mt-auto pt-2">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full text-sm font-heading font-medium text-bg-primary transition-all duration-300 hover:shadow-lg whitespace-nowrap"
              style={{ backgroundColor: project.accent, boxShadow: `0 0 20px ${project.accent}30` }}
            >
              View Live
            </a>
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2 rounded-full text-sm font-heading font-medium border transition-all duration-300 hover:bg-white/5 whitespace-nowrap"
              style={{ borderColor: `${project.accent}40`, color: project.accent }}
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Decorative corner accent */}
        <div
          className="absolute top-0 right-0 w-24 h-24 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 100% 0%, ${project.accent}15 0%, transparent 70%)`,
          }}
        />
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative gradient-mesh">
      <div className="section-container">
        <SectionHeader
          title="Featured Projects"
          subtitle="End-to-end applications I've built"
          accent="violet"
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
          {projects.map((project, i) => (
            <TiltCard key={project.title} project={project} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
