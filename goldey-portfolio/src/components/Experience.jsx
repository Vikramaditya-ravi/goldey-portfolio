import { useRef } from 'react';
import { EXPERIENCE } from '../data';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

function handleTilt(e, card) {
  const r  = card.getBoundingClientRect();
  const x  = e.clientX - r.left  - r.width  / 2;
  const y  = e.clientY - r.top   - r.height / 2;
  const rx = (-y / r.height) * 9;
  const ry = ( x / r.width)  * 9;
  card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(10px)`;
}

function resetTilt(card) {
  card.style.transform = 'perspective(700px) rotateX(0) rotateY(0) translateZ(0)';
}

export default function Experience() {
  const labelRef   = useRef(null);
  const titleRef   = useRef(null);
  const wrapperRef = useRef(null);

  const labelVisible   = useIntersectionObserver(labelRef);
  const titleVisible   = useIntersectionObserver(titleRef);
  const wrapperVisible = useIntersectionObserver(wrapperRef);

  return (
    <section id="experience" aria-labelledby="experience-title">
      <div className="exp-inner">
        <p ref={labelRef} className={`section-label reveal${labelVisible ? ' visible' : ''}`}>
          Work History
        </p>
        <h2 ref={titleRef} className={`section-title reveal${titleVisible ? ' visible' : ''}`} id="experience-title">
          Professional <span>Experience</span>
        </h2>
      </div>

      <div ref={wrapperRef} className={`exp-scroll-wrapper reveal${wrapperVisible ? ' visible' : ''}`}>
        <div className="exp-cards">
          {EXPERIENCE.map((job, i) => (
            <article
              key={i}
              className="exp-card"
              aria-label={`Experience at ${job.org}`}
              onMouseMove={(e) => handleTilt(e, e.currentTarget)}
              onMouseLeave={(e) => resetTilt(e.currentTarget)}
            >
              <span className="exp-badge">{job.badge}</span>
              <div className="role">{job.role}</div>
              <div className="org">{job.org}</div>
              <div className="date">
                <span className="date-dot" aria-hidden="true" />
                {job.date}
              </div>
              <ul>
                {job.bullets.map((b, j) => (
                  <li key={j}>{b}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
