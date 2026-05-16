import { useRef } from 'react';
import { PERSON } from '../data';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function About() {
  const avatarRef = useRef(null);
  const textRef   = useRef(null);
  const labelRef  = useRef(null);
  const titleRef  = useRef(null);

  const avatarVisible = useIntersectionObserver(avatarRef);
  const textVisible   = useIntersectionObserver(textRef);
  const labelVisible  = useIntersectionObserver(labelRef);
  const titleVisible  = useIntersectionObserver(titleRef);

  return (
    <section id="about" aria-labelledby="about-title">
      <p ref={labelRef} className={`section-label reveal${labelVisible ? ' visible' : ''}`}>
        Who I Am
      </p>
      <h2 ref={titleRef} className={`section-title reveal${titleVisible ? ' visible' : ''}`} id="about-title">
        About <span>Me</span>
      </h2>

      <div className="about-grid">
        <div ref={avatarRef} className={`avatar-wrapper reveal-left${avatarVisible ? ' visible' : ''}`}>
          <div className="avatar" role="img" aria-label="Avatar with initials GG">GG</div>
          <div className="about-badges">
            <span className="badge">🎂 {PERSON.dob}</span>
            <span className="badge">📍 {PERSON.location}</span>
          </div>
        </div>

        <div ref={textRef} className={`about-text reveal${textVisible ? ' visible' : ''}`}>
          <p>
            I&apos;m a dedicated commerce professional with a Master&apos;s in Commerce from MJPRU
            University, combining academic rigor with real-world administrative and teaching
            experience spanning over three years.
          </p>
          <p>
            Teaching sharpened far more than pedagogy — it built strong communication, meticulous
            documentation, record-keeping, and cross-functional coordination skills that translate
            directly into office and banking environments.
          </p>
          <p>
            I thrive in structured, goal-oriented settings and bring a calm, detail-driven, and
            professional approach to every task. Actively seeking opportunities in administration,
            banking, or office management where I can grow and contribute meaningfully.
          </p>
        </div>
      </div>
    </section>
  );
}
