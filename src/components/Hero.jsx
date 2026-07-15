import { useState, useRef, lazy, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Canvas } from '@react-three/fiber';
import { useMousePosition, useReducedMotion, useMediaQuery } from '../hooks/useAnimations';
import { personalInfo, socialLinks } from '../config/data';

const Scene3D = lazy(() => import('./Scene3D'));

function CursorGlow({ mousePos }) {
  return (
    <div
      className="fixed pointer-events-none z-50 w-72 h-72 rounded-full opacity-20"
      style={{
        background: `radial-gradient(circle, rgba(0,229,199,0.3) 0%, transparent 70%)`,
        left: mousePos.x,
        top: mousePos.y,
        transform: 'translate(-50%, -50%)',
        transition: 'left 0.15s ease-out, top 0.15s ease-out',
      }}
    />
  );
}

function MagneticButton({ children, href, onClick, variant = 'primary', className = '' }) {
  const btnRef = useRef(null);
  const reducedMotion = useReducedMotion();

  const handleMouseMove = (e) => {
    if (reducedMotion) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    btnRef.current.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
  };

  const handleMouseLeave = () => {
    if (btnRef.current) {
      btnRef.current.style.transform = 'translate(0, 0)';
    }
  };

  const baseClasses = variant === 'primary'
    ? 'px-8 py-3 bg-accent text-bg-primary font-semibold rounded-full font-heading text-sm tracking-wide hover:shadow-[0_0_30px_var(--color-accent-glow)] transition-shadow duration-300'
    : 'px-8 py-3 rounded-full font-heading text-sm tracking-wide magnetic-btn text-accent border border-accent/30 hover:bg-accent/10 transition-all duration-300';

  const Component = href ? 'a' : 'button';

  return (
    <Component
      ref={btnRef}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`${baseClasses} ${className} cursor-pointer inline-block`}
      style={{ transition: 'transform 0.15s ease-out, box-shadow 0.3s, background 0.3s' }}
    >
      {children}
    </Component>
  );
}

function SocialIcon({ name, url }) {
  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="w-11 h-11 rounded-full border border-border flex items-center justify-center text-text-secondary hover:text-accent hover:border-accent/50 hover:bg-accent/5 transition-all duration-300 group relative"
      whileHover={{ scale: 1.1, y: -2 }}
      whileTap={{ scale: 0.95 }}
    >
      {name === 'GitHub' ? (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ) : (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      )}
      <span className="absolute -bottom-7 left-1/2 -translate-x-1/2 text-xs text-text-muted opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        {name}
      </span>
    </motion.a>
  );
}

function LoadingScreen() {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-bg-primary">
      <motion.div
        className="flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          className="w-12 h-12 border-2 border-accent rounded-full border-t-transparent"
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
        />
        <span className="text-accent font-heading text-sm tracking-widest">LOADING</span>
      </motion.div>
    </div>
  );
}

export default function Hero() {
  const mousePosition = useMousePosition();
  const [mouseScreen, setMouseScreen] = useState({ x: 0, y: 0 });
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [loaded, setLoaded] = useState(false);

  const handleMouseMove = (e) => {
    setMouseScreen({ x: e.clientX, y: e.clientY });
  };

  const nameLetters = "Ashfak".split("");

  return (
    <section
      id="hero"
      className="relative w-full h-screen overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      {/* Cursor glow */}
      <CursorGlow mousePos={mouseScreen} />

      {/* 3D Canvas background */}
      <div className="absolute inset-0 z-0">
        <Suspense fallback={null}>
          <Canvas
            camera={{ position: [0, 0, 5], fov: 50 }}
            dpr={isMobile ? [1, 1.5] : [1, 2]}
            gl={{ antialias: true, alpha: true }}
            onCreated={() => setLoaded(true)}
          >
            <Scene3D mousePosition={mousePosition} isMobile={isMobile} />
          </Canvas>
        </Suspense>
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-bg-primary/30 via-transparent to-bg-primary pointer-events-none" />

      {/* Loading */}
      {!loaded && <LoadingScreen />}

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        {/* Animated name */}
        <motion.h1
          className="font-heading text-6xl md:text-8xl lg:text-9xl font-bold mb-4 tracking-tight"
          initial="hidden"
          animate="visible"
        >
          <div className="flex flex-wrap justify-center gap-2 md:gap-3">
            {nameLetters.map((letter, i) => (
              <motion.span
                key={i}
                className="inline-block bg-gradient-to-b from-text-primary to-text-primary/70 bg-clip-text text-transparent"
                variants={{
                  hidden: { y: 80, opacity: 0, rotateX: -90 },
                  visible: {
                    y: 0,
                    opacity: 1,
                    rotateX: 0,
                    transition: {
                      duration: 0.7,
                      delay: 0.3 + i * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    },
                  },
                }}
              >
                {letter}
              </motion.span>
            ))}
          </div>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-text-secondary font-body text-base md:text-lg lg:text-xl max-w-2xl mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.6 }}
        >
          {personalInfo.subtitle}
        </motion.p>

        {/* Title tag */}
        <motion.p
          className="text-accent font-heading text-sm md:text-base tracking-widest uppercase mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
        >
          {personalInfo.title}
        </motion.p>

        {/* Location */}
        <motion.div
          className="flex items-center gap-2 text-text-muted text-sm mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.6 }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
            <circle cx="12" cy="10" r="3" />
          </svg>
          {personalInfo.location}
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="flex flex-wrap gap-4 justify-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, duration: 0.6 }}
        >
          <MagneticButton onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>
            View Projects
          </MagneticButton>
          <MagneticButton variant="outline" href={personalInfo.resumeUrl}>
            Download Resume
          </MagneticButton>
        </motion.div>

        {/* Social Icons */}
        <motion.div
          className="flex gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.6 }}
        >
          {socialLinks.map((link) => (
            <SocialIcon key={link.name} name={link.name} url={link.url} />
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          <span className="text-text-muted text-xs tracking-widest">SCROLL</span>
          <motion.div
            className="w-5 h-8 rounded-full border border-text-muted/30 flex justify-center p-1"
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <motion.div className="w-1.5 h-1.5 rounded-full bg-accent" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
