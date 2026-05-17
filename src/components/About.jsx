import './About.css';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Background</div>
          <h3 className="section-title">About <em>me</em></h3>
        </div>

        <div className="about__inner">
          {/* Left: initials block + contact facts */}
          <div className="about__aside">
            {/* <div className="about__monogram" aria-hidden="true">MI</div> */}

            <ul className="about__facts">
              <li>
                <span className="fact__key">Location</span>
                <span className="fact__val">Karachi, Pakistan</span>
              </li>
              <li>
                <span className="fact__key">Email</span>
                <a href="mailto:imiqbal7070@gmail.com" className="fact__val fact__link">
                  imiqbal7070@gmail.com
                </a>
              </li>
              <li>
                <span className="fact__key">Phone</span>
                <a href="tel:+923346699401" className="fact__val fact__link">
                  +92 334 6699401
                </a>
              </li>
              <li>
                <span className="fact__key">Status</span>
                <span className="fact__val fact__status">
                  <span className="hero__status-dot" style={{ display: 'inline-block', width: 7, height: 7, borderRadius: '50%', background: '#4ade80', flexShrink: 0 }} />
                  Available
                </span>
              </li>
            </ul>
          </div>

          {/* Right: text */}
          <div className="about__content">
            <p className="about__p">
              I'm a software engineering student doing two programmes simultaneously —
              a <strong>BS in Software Engineering & AI</strong> at UBIT, University of Karachi,
              and an <strong>Advanced Diploma in Software Engineering</strong> at Aptech Pakistan.
              That sounds like a lot, and it is, but it means I've had to prioritise building
              real things over just passing exams.
            </p>
            <p className="about__p">
              My main focus is full-stack development with the MERN stack and ASP.NET Core MVC.
              I'm also genuinely interested in AI integration — not the marketing kind,
              but the kind where you run a local Llama 3 model via Ollama, wire it to a Node.js
              backend, and see what breaks. Flutter is my mobile stack. I've shipped
              cross-platform apps with Firebase and Google Maps SDK.
            </p>
            <p className="about__p">
              I care about clean architecture, code that's actually readable, and
              shipping things that work. If you need someone who can own a feature
              from database schema to deployed UI — let's talk.
            </p>

            <div className="about__ctas">
              <a href="mailto:imiqbal7070@gmail.com" className="btn btn-primary">
                <i className="fas fa-paper-plane" /> Get in touch
              </a>
              <a href="/Muhammad_Iqbal_Resume.pdf" className="btn btn-outline" download>
                <i className="fas fa-download" /> Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
