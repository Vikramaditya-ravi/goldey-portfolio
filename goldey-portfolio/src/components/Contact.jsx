import { useRef, useState } from 'react';
import { PERSON } from '../data';
import { useIntersectionObserver } from '../hooks/useIntersectionObserver';

export default function Contact() {
  const labelRef = useRef(null);
  const titleRef = useRef(null);
  const cardRef  = useRef(null);

  const labelVisible = useIntersectionObserver(labelRef);
  const titleVisible = useIntersectionObserver(titleRef);
  const cardVisible  = useIntersectionObserver(cardRef);

  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(PERSON.email).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    }).catch(() => {});
  }

  return (
    <section id="contact" aria-labelledby="contact-title">
      <p ref={labelRef} className={`section-label reveal${labelVisible ? ' visible' : ''}`}>
        Get In Touch
      </p>
      <h2 ref={titleRef} className={`section-title reveal${titleVisible ? ' visible' : ''}`} id="contact-title">
        Let&apos;s <span>Connect</span>
      </h2>

      <div ref={cardRef} className={`contact-card reveal${cardVisible ? ' visible' : ''}`}>
        <div className="contact-items">

          <div className="contact-item">
            <div className="contact-icon" aria-hidden="true">✉️</div>
            <div className="contact-item-text">
              <small>Email</small>
              <a href={PERSON.emailHref}>{PERSON.email}</a>
              <br />
              <button
                className={`copy-btn${copied ? ' copied' : ''}`}
                onClick={handleCopy}
                aria-label="Copy email address to clipboard"
              >
                <span>{copied ? '✓' : '📋'}</span>
                {copied ? 'Copied!' : 'Copy Email'}
              </button>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon" aria-hidden="true">📞</div>
            <div className="contact-item-text">
              <small>Phone</small>
              <a href={PERSON.phoneHref}>{PERSON.phone}</a>
            </div>
          </div>

          <div className="contact-item">
            <div className="contact-icon" aria-hidden="true">📍</div>
            <div className="contact-item-text">
              <small>Location</small>
              <span>{PERSON.location}</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
