
import {
  FiCode,
  FiShield,
  FiMonitor,
  FiTrendingUp
} from 'react-icons/fi';

function About() {
  const skills = [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React',
    'Bootstrap',
    'Tailwind CSS',
    'Python',
    'Django',
    'Git',
    'GitHub',
    'Vite'
  ];

  return (
    <section className="about-section section-padding" id="about">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label">GET TO KNOW ME</span>
          <h2 className="section-heading">
            About <span className="text-accent">Me</span>
          </h2>
          <p className="section-subtitle">
            Combining technology, creativity and operational
            experience to build meaningful digital solutions.
          </p>
        </div>

        <div className="row align-items-center g-5">
          <div className="col-lg-5">
            <div className="about-card">
              <div className="about-icon">
                <FiCode size={55} />
              </div>
              <h3>SAMSON PETERS</h3>
              <p>Full-Stack Web Developer</p>

              <div className="about-divider"></div>

              <div className="about-stat">
                <FiMonitor />
                <span>Web Development</span>
              </div>

              <div className="about-stat">
                <FiShield />
                <span>Security Operations</span>
              </div>

              <div className="about-stat">
                <FiTrendingUp />
                <span>Digital Solutions</span>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <h3 className="about-heading">
              Building Technology Solutions With Purpose.
            </h3>

            <p className="about-text">
              I am a Full-Stack Web Developer focused on creating
              responsive, functional and user-friendly web
              applications. I enjoy transforming ideas into
              practical digital experiences that solve real
              problems.
            </p>

            <p className="about-text">
              My technical experience includes frontend
              development with HTML, CSS, JavaScript and React,
              alongside backend development with Python and
              Django. I also work with modern development tools
              such as Bootstrap, Tailwind CSS, Git and GitHub.
            </p>

            <p className="about-text">
              Beyond software development, my professional
              background in security operations has strengthened
              my analytical thinking, problem-solving,
              coordination and attention to detail. These skills
              influence how I approach technology and digital
              projects.
            </p>

            <p className="about-text">
              I have also completed the ALX Africa AI Career
              Essentials programme and undertaken collaborative
              software engineering training at Torilo Academy.
              I continue to develop my knowledge of AI-powered
              solutions and digital technologies.
            </p>

            <h4 className="skills-heading">Technical Skills</h4>

            <div className="skills-list">
              {skills.map((skill) => (
                <span className="skill-tag" key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
