import { useRef } from 'react';
import { SKILLS, LANGUAGES } from '../data';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

function SkillGroup({ groupName, skills }) {
  const ref     = useRef(null);
  const visible = useIntersectionObserver(ref);

  return (
    <div ref={ref} className={`reveal${visible ? ' visible' : ''}`}>
      <div className="skills-group">
        <h3>{groupName}</h3>
        {skills.map((skill) => (
          <div key={skill.name} className="skill-item">
            <div className="skill-header">
              <span className="skill-name">{skill.name}</span>
              <span className="skill-pct">{skill.pct}%</span>
            </div>
            <div
              className="skill-bar-bg"
              role="progressbar"
              aria-valuenow={skill.pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`${skill.name} ${skill.pct}%`}
            >
              <div
                className="skill-bar-fill"
                style={{ width: visible ? `${skill.pct}%` : '0%' }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  const langRef  = useRef(null);

  const labelVisible = useIntersectionObserver(labelRef);
  const titleVisible = useIntersectionObserver(titleRef);
  const langVisible  = useIntersectionObserver(langRef);

  return (
    <section id="skills" aria-labelledby="skills-title">
      <p ref={labelRef} className={`section-label reveal${labelVisible ? ' visible' : ''}`}>
        Capabilities
      </p>
      <h2 ref={titleRef} className={`section-title reveal${titleVisible ? ' visible' : ''}`} id="skills-title">
        Skills &amp; <span>Expertise</span>
      </h2>

      <div className="skills-groups">
        {Object.entries(SKILLS).map(([groupName, skills]) => (
          <SkillGroup key={groupName} groupName={groupName} skills={skills} />
        ))}
      </div>

      <div ref={langRef} className={`languages-section reveal${langVisible ? ' visible' : ''}`}>
        <p className="lang-label">Languages</p>
        <div className="languages">
          {LANGUAGES.map(({ label, className }) => (
            <span key={label} className={`lang-chip ${className}`}>{label}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
