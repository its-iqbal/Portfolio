import { useEffect, useRef, useState } from 'react';
import './Hero.css';

/* Typewriter — kept but used for role, not marketing copy */
function useTypewriter(words, speed = 80, pause = 2200) {
  const [display, setDisplay] = useState('');
  const [idx, setIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[idx % words.length];
    let timeout;
    if (!deleting) {
      if (display.length < word.length) {
        timeout = setTimeout(() => setDisplay(word.slice(0, display.length + 1)), speed);
      } else {
        timeout = setTimeout(() => setDeleting(true), pause);
      }
    } else {
      if (display.length > 0) {
        timeout = setTimeout(() => setDisplay(display.slice(0, -1)), speed / 2);
      } else {
        setDeleting(false);
        setIdx((i) => i + 1);
      }
    }
    return () => clearTimeout(timeout);
  }, [display, deleting, idx, words, speed, pause]);

  return display;
}

const ROLES = ['MERN Stack', 'ASP.NET Core', 'Flutter', 'AI Integrations'];

export default function Hero() {
  const typedText = useTypewriter(ROLES);

  const scrollToProjects = () =>
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  const scrollToContact = () =>
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="hero" id="hero">
      <div className="container hero__inner">
        {/* Left: the actual content */}
        <div className="hero__content">
          {/* Status line */}
          <div className="hero__status">
            <span className="hero__status-dot" />
            Open to work — internships & junior roles
          </div>

          <h2 className="hero__name">
            Muhammad<br />Iqbal
          </h2>

          <div className="hero__role-row">
            <span className="hero__role-label">Full-Stack Developer —&nbsp;</span>
            <span className="hero__role-typed">
              {typedText}<span className="cursor">_</span>
            </span>
          </div>

          <p className="hero__bio">
            I build full-stack web and mobile apps. My stack is primarily MERN,
            ASP.NET Core MVC, and Flutter. I've been integrating local LLMs
            into real projects — not just prompting, actually wiring up Ollama
            to backends and shipping it.
          </p>

          <div className="hero__stats">
            <div className="stat">
              <span className="stat__num">5+</span>
              <span className="stat__label">Projects shipped</span>
            </div>
            <div className="stat__sep" />
            <div className="stat">
              <span className="stat__num">3</span>
              <span className="stat__label">Tech stacks</span>
            </div>
            <div className="stat__sep" />
            <div className="stat">
              <span className="stat__num">2+</span>
              <span className="stat__label">Years building</span>
            </div>
          </div>

          <div className="hero__ctas">
            <button className="btn btn-primary" onClick={scrollToProjects}>
              See my work
            </button>
            <button className="btn btn-outline" onClick={scrollToContact}>
              Get in touch
            </button>
          </div>

          <div className="hero__socials">
            <a href="https://github.com/its-iqbal" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <i className="fab fa-github" /> GitHub
            </a>
            <a href="https://www.linkedin.com/in/muhammad-iqbal-84679a34b/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <i className="fab fa-linkedin" /> LinkedIn
            </a>
            <a href="mailto:imiqbal7070@gmail.com" aria-label="Email">
              <i className="fas fa-envelope" /> Email
            </a>
          </div>
        </div>

        {/* Right: editorial code block — clean, functional, not a spinning blob */}
        <div className="hero__code-panel" aria-hidden="true">
          <div className="code-panel__bar">
            <span className="code-dot code-dot--r" />
            <span className="code-dot code-dot--y" />
            <span className="code-dot code-dot--g" />
            <span className="code-panel__filename">stack.config.js</span>
          </div>
          <pre className="code-panel__body"><code>{`const iqbal = {
  stack: {
    web:    ['React', 'Node', 'Express'],
    server: ['ASP.NET Core', 'C#'],
    mobile: ['Flutter', 'Dart'],
    db:     ['SQL Server', 'MongoDB'],
  },
  location: 'Karachi, Pakistan',
  available: true,
};

export default iqbal;`}</code></pre>
        </div>
      </div>

      {/* Bottom scroll hint — minimal, no mouse animation */}
      <div className="hero__scroll-hint">
        <span>scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  );
}
