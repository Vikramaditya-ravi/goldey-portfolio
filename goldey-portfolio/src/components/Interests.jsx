import { useRef } from 'react';
import { INTERESTS } from '../data';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function Interests() {
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  const gridRef  = useRef(null);

  const labelVisible = useIntersectionObserver(labelRef);
  const titleVisible = useIntersectionObserver(titleRef);
  const gridVisible  = useIntersectionObserver(gridRef);

  return (
    <section id="interests" aria-labelledby="interests-title">
      <p ref={labelRef} className={`section-label reveal${labelVisible ? ' visible' : ''}`}>
        Beyond Work
      </p>
      <h2 ref={titleRef} className={`section-title reveal${titleVisible ? ' visible' : ''}`} id="interests-title">
        My <span>Interests</span>
      </h2>

      <div ref={gridRef} className={`interests-grid reveal${gridVisible ? ' visible' : ''}`}>
        {INTERESTS.map(({ icon, title, desc }) => (
          <div key={title} className="interest-card">
            <span className="interest-icon" aria-hidden="true">{icon}</span>
            <div>
              <h3>{title}</h3>
              <p>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
