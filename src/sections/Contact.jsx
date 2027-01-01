
import { useState } from 'react';

import {
  FiMail,
  FiMapPin,
  FiGlobe,
  FiSend,
  FiGithub,
  FiLinkedin
} from 'react-icons/fi';

import { SiFiverr } from 'react-icons/si';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('idle');

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setStatus('sending');

    try {
      const response = await fetch(
        'https://formspree.io/f/mgayqekv',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(formData)
        }
      );

      if (!response.ok) {
        throw new Error('Message submission failed.');
      }

      setStatus('success');

      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });

    } catch {
      setStatus('error');
    }
  };

  return (
    <section className="contact-section section-padding" id="contact">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label">LET'S CONNECT</span>

          <h2 className="section-heading">
            Get In <span className="text-accent">Touch</span>
          </h2>

          <p className="section-subtitle">
            Have a project, business idea or opportunity?
            Let's discuss how we can work together.
          </p>
        </div>

        <div className="row g-5">
          <div className="col-lg-5">
            <div className="contact-info">
              <h3>Let's Work Together</h3>

              <p>
                I'm interested in web development projects,
                digital solutions and opportunities to create
                meaningful results.
              </p>

              <div className="contact-detail">
                <FiMail aria-hidden="true" />
                <div>
                  <strong>Email</strong>
                  <span>
                    <a href="mailto:samson.peters85@gmail.com">
                      samson.peters85@gmail.com
                    </a>
                  </span>
                </div>
              </div>

              <div className="contact-detail">
                <FiMapPin aria-hidden="true" />
                <div>
                  <strong>Location</strong>
                  <span>Nigeria</span>
                </div>
              </div>

              <div className="contact-detail">
                <FiGlobe aria-hidden="true" />
                <div>
                  <strong>Availability</strong>
                  <span>Open to Freelance Opportunities</span>
                </div>
              </div>

              <div className="contact-socials">
                <a
                  href="https://github.com/samson-peters-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                >
                  <FiGithub
                    aria-hidden="true"
                    role="presentation"
                    focusable="false"
                  />
                </a>

                <a
                  href="https://www.linkedin.com/in/samsonpeters85/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                >
                  <FiLinkedin
                    aria-hidden="true"
                    role="presentation"
                    focusable="false"
                  />
                </a>

                <a
                  href="https://www.fiverr.com/samsonpeters787"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Fiverr profile"
                >
                  <SiFiverr
                    aria-hidden="true"
                    role="presentation"
                    focusable="false"
                  />
                </a>

                <a
                  href="https://www.upwork.com/freelancers/~013050140fa4436e8c?mp_source=share/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Upwork profile"
                >
                  Up
                </a>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <form className="contact-form" onSubmit={handleSubmit}>
              <div className="row g-3">

                <div className="col-md-6">
                  <label htmlFor="contact-name">Your Name</label>

                  <input
                    type="text"
                    id="contact-name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>

                <div className="col-md-6">
                  <label htmlFor="contact-email">Email Address</label>

                  <input
                    type="email"
                    id="contact-email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                  />
                </div>

                <div className="col-12">
                  <label htmlFor="contact-subject">Subject</label>

                  <input
                    type="text"
                    id="contact-subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What is your project about?"
                    required
                  />
                </div>

                <div className="col-12">
                  <label htmlFor="contact-message">Message</label>

                  <textarea
                    id="contact-message"
                    name="message"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    required
                  ></textarea>
                </div>

                <div className="col-12">
                  <button
                    type="submit"
                    className="contact-submit"
                    disabled={status === 'sending'}
                  >
                    {status === 'sending'
                      ? 'Sending...'
                      : 'Send Message'}

                    <FiSend aria-hidden="true" />
                  </button>

                  {status === 'success' && (
                    <p className="form-success" role="status">
                      Your message has been submitted successfully!
                    </p>
                  )}

                  {status === 'error' && (
                    <p className="form-error" role="alert">
                      Message could not be sent. Please try again.
                    </p>
                  )}
                </div>

              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
