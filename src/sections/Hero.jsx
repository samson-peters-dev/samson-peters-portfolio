
import {
  FiArrowRight,
  FiCode,
  FiDownload,
  FiLayers,
  FiMonitor
} from 'react-icons/fi';

import profileImage from '../assets/samson-peters.jpeg';

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-7">
            <span className="hero-badge">
              <span className="status-dot"></span>
              Available for Freelance Projects
            </span>

            <h1 className="hero-title">
              Building Digital
              <span className="text-highlight">
                {' '}Experiences
              </span>
              {' '}That Make a Difference.
            </h1>

            <h2 className="hero-subtitle">
              Hi, I'm <span>Samson Peters</span>
            </h2>

            <p className="hero-description">
              A Full-Stack Web Developer passionate about building
              modern, responsive and scalable digital solutions.
              I help businesses transform ideas into functional
              and engaging web experiences.
            </p>

            
            <div className="hero-buttons">
                <a href="#contact" className="btn-primary-custom">
                    Hire Me <FiArrowRight className="ms-2" />
                </a>

                <a href="#portfolio" className="btn-outline-dark-custom">
                    View My Work <FiCode className="ms-2" />
                </a>

                <a
                    href="/samson-peters-cv.pdf"
                    download="Samson-Peters-CV.pdf"
                    className="btn-download-custom"
                >
                    Download CV <FiDownload className="ms-2" />
                </a>
            </div>

            <div className="hero-highlights">
              <div className="highlight-item">
                <FiMonitor />
                <span>Web Development</span>
              </div>

              <div className="highlight-item">
                <FiLayers />
                <span>Digital Solutions</span>
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="hero-visual">
              <div className="hero-profile-frame">
                <img
                  src={profileImage}
                  alt="Samson Peters - Full-Stack Web Developer"
                  className="hero-profile-image"
                />
              </div>

              <div className="floating-card">
                <FiCode />
                <div>
                  <strong>Modern Development</strong>
                  <small>Building for the future</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;