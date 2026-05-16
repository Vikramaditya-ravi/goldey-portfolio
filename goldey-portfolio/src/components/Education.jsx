import { useRef } from 'react';
import { EDUCATION } from '../data';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function Education() {
  const labelRef    = useRef(null);
  const titleRef    = useRef(null);
  const timelineRef = useRef(null);

  const labelVisible    = useIntersectionObserver(labelRef);
  const titleVisible    = useIntersectionObserver(titleRef);
  const timelineVisible = useIntersectionObserver(timelineRef);

  return (
    <section id="education" aria-labelledby="education-title">
      <p ref={labelRef} className={`section-label reveal${labelVisible ? ' visible' : ''}`}>
        Academic Background
      </p>
      <h2 ref={titleRef} className={`section-title reveal${titleVisible ? ' visible' : ''}`} id="education-title">
        <span>Education</span>
      </h2>

      <div ref={timelineRef} className={`timeline reveal${timelineVisible ? ' visible' : ''}`}>
        {EDUCATION.map((item, i) => (
          <div key={i} className="timeline-item">
            <div className="timeline-card">
              <h3>{item.degree}</h3>
              <p className="school">{item.school}</p>
              <p className="years">{item.years}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
