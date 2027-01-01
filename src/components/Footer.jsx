
import {
  FiCode,
  FiGithub,
  FiLinkedin,
  FiArrowUp
} from 'react-icons/fi';

import { SiFiverr } from 'react-icons/si';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="container">
        <div className="footer-main">

          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <FiCode
                aria-hidden="true"
                role="presentation"
                focusable="false"
              />
              SAMSON <span>PETERS</span>
            </a>

            <p>
              Building Smart, Secure & Scalable Digital Solutions.
            </p>
          </div>

          <div className="footer-navigation">
            <h4>Quick Links</h4>

            <div className="footer-links">
              <a href="#home">Home</a>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#portfolio">Portfolio</a>
              <a href="#contact">Contact</a>
            </div>
          </div>

          <div className="footer-social">
            <h4>Connect With Me</h4>

            <div className="footer-social-links">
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
                href="https://www.upwork.com/freelancers/~013050140fa4436e8c?mp_source=share"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Upwork profile"
              >
                Up
              </a>
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            © {currentYear} Samson Peters. All Rights Reserved.
          </p>

          <a href="#home" className="back-to-top">
            Back to Top
            <FiArrowUp
              aria-hidden="true"
              role="presentation"
              focusable="false"
            />
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
