import { useState } from 'react';
import './Contact.css';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // 'idle', 'sending', 'sent', 'error'

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    try {
      // Using the Formspree endpoint from your vanilla HTML project
      const response = await fetch('https://formspree.io/f/xyzrqgwa', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message
        })
      });

      if (response.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', subject: '', message: '' }); // Clear form
      } else {
        setStatus('error');
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setStatus('error');
    }
  };

  return (
    <section className="section" id="contact">
      <div className="container">
        <div className="section-header">
          <div className="section-label">Contact</div>
          <h3 className="section-title">Let's <em>talk</em></h3>
          <p className="section-subtitle">
            If you have a project, an internship offer, or just want to see
            my code — reach out. I reply to everything.
          </p>
        </div>

        <div className="contact__inner">
          {/* Left: direct contact */}
          <div className="contact__info">
            <a href="mailto:imiqbal7070@gmail.com" className="contact-item">
              <span className="contact-item__label">Email</span>
              <span className="contact-item__value">imiqbal7070@gmail.com <i className="fas fa-arrow-up-right-from-square" /></span>
            </a>
            <a href="tel:+923346699401" className="contact-item">
              <span className="contact-item__label">Phone</span>
              <span className="contact-item__value">+92 334 6699401</span>
            </a>
            <a href="https://github.com/its-iqbal" target="_blank" rel="noopener noreferrer" className="contact-item">
              <span className="contact-item__label">GitHub</span>
              <span className="contact-item__value">github.com/its-iqbal <i className="fas fa-arrow-up-right-from-square" /></span>
            </a>
            <a href="https://www.linkedin.com/in/muhammad-iqbal-84679a34b/" target="_blank" rel="noopener noreferrer" className="contact-item">
              <span className="contact-item__label">LinkedIn</span>
              <span className="contact-item__value">linkedin.com/muhammad-iqbal <i className="fas fa-arrow-up-right-from-square" /></span>
            </a>

            <div className="contact__note">
              <i className="fas fa-map-marker-alt" /> Karachi, Pakistan
            </div>
          </div>

          {/* Right: form */}
          <div className="contact__form-wrap">
            {status === 'sent' ? (
              <div className="contact__success">
                <i className="fas fa-check" style={{ fontSize: '2rem', color: '#4ade80', marginBottom: '1rem' }} />
                <h4>Message sent successfully!</h4>
                <p>Thank you for reaching out. I'll get back to you shortly.</p>
                <button className="btn btn-outline" onClick={() => setStatus('idle')} style={{ marginTop: '1rem' }}>
                  Send another
                </button>
              </div>
            ) : (
              <form className="contact__form" onSubmit={handleSubmit}>
                {status === 'error' && (
                  <div className="contact__error" style={{ color: '#ef4444', marginBottom: '1rem' }}>
                    Oops! There was a problem submitting your form. Please try again.
                  </div>
                )}
                
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label" htmlFor="name">Name</label>
                    <input
                      id="name" name="name" type="text"
                      className="form-input" placeholder="Your name"
                      value={form.name} onChange={handleChange} required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label" htmlFor="email">Email</label>
                    <input
                      id="email" name="email" type="email"
                      className="form-input" placeholder="you@example.com"
                      value={form.email} onChange={handleChange} required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject</label>
                  <input
                    id="subject" name="subject" type="text"
                    className="form-input" placeholder="What's this about?"
                    value={form.subject} onChange={handleChange} required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea
                    id="message" name="message"
                    className="form-input form-textarea"
                    placeholder="Say what you need to say."
                    rows={5}
                    value={form.message} onChange={handleChange} required
                  />
                </div>

                <button type="submit" className="btn btn-primary contact__submit" disabled={status === 'sending'}>
                  {status === 'sending'
                    ? <><i className="fas fa-spinner fa-spin" /> Sending…</>
                    : 'Send message'
                  }
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}