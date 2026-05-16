import { useEffect, useRef, useState } from 'react';
import { PERSON, TYPEWRITER_ROLES } from '../data';

export default function Hero() {
  const canvasRef = useRef(null);
  const animFrameRef = useRef(null);
  const timeoutRef = useRef(null);
  const loopStateRef = useRef({ roleIdx: 0, charIdx: 0, deleting: false });

  const [displayText, setDisplayText] = useState('');

  // Typewriter
  useEffect(() => {
    function typewrite() {
      const { roleIdx, charIdx, deleting } = loopStateRef.current;
      const current = TYPEWRITER_ROLES[roleIdx];

      if (!deleting) {
        const next = charIdx + 1;
        loopStateRef.current.charIdx = next;
        setDisplayText(current.slice(0, next));
        if (next === current.length) {
          loopStateRef.current.deleting = true;
          timeoutRef.current = setTimeout(typewrite, 1900);
          return;
        }
      } else {
        const next = charIdx - 1;
        loopStateRef.current.charIdx = next;
        setDisplayText(current.slice(0, next));
        if (next === 0) {
          loopStateRef.current.deleting = false;
          loopStateRef.current.roleIdx = (roleIdx + 1) % TYPEWRITER_ROLES.length;
        }
      }
      timeoutRef.current = setTimeout(typewrite, deleting ? 55 : 85);
    }

    timeoutRef.current = setTimeout(typewrite, 900);
    return () => clearTimeout(timeoutRef.current);
  }, []);

  // Particle canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');

    function resize() {
      canvas.width  = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    class Particle {
      constructor() { this.reset(true); }
      reset(randomY = false) {
        this.x = Math.random() * canvas.width;
        this.y = randomY ? Math.random() * canvas.height : canvas.height + 5;
        this.size = Math.random() * 1.8 + 0.4;
        this.speedX = (Math.random() - 0.5) * 0.35;
        this.speedY = -(Math.random() * 0.3 + 0.1);
        this.opacity = Math.random() * 0.35 + 0.08;
      }
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        if (this.y < -5 || this.x < -5 || this.x > canvas.width + 5) this.reset();
      }
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(201,184,232,${this.opacity})`;
        ctx.fill();
      }
    }

    const particles = Array.from({ length: 85 }, () => new Particle());

    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => { p.update(); p.draw(); });
      animFrameRef.current = requestAnimationFrame(loop);
    }
    animFrameRef.current = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(animFrameRef.current);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section id="hero" aria-label="Hero introduction">
      <canvas id="particles-canvas" ref={canvasRef} aria-hidden="true" />
      <div className="hero-blob" aria-hidden="true" />
      <div className="hero-blob-2" aria-hidden="true" />

      <div className="hero-content">
        <p className="hero-eyebrow">Portfolio</p>
        <h1 className="hero-name">{PERSON.name}</h1>
        <p className="hero-typewriter" aria-live="polite">
          {displayText}<span className="cursor" aria-hidden="true" />
        </p>
        <p className="hero-tagline">{PERSON.tagline}</p>
        <div className="hero-cta">
          <a href={PERSON.resumePdf} download className="btn btn-primary" aria-label="Download resume">
            ↓ Download Resume
          </a>
          <a href="#contact" className="btn btn-secondary" aria-label="Go to contact section">
            Let&apos;s Connect →
          </a>
        </div>
      </div>
    </section>
  );
}
