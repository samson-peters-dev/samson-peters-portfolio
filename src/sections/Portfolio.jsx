
import {
  FiExternalLink,
  FiGithub,
  FiShoppingBag,
  FiShield,
  FiMonitor
} from 'react-icons/fi';

function Portfolio() {
  const projects = [
    {
      icon: <FiMonitor />,
      category: 'Web Development',
      title: 'Business Website',
      description:
        'A responsive business website concept designed to establish a professional online presence and showcase services.',
      technologies: ['React', 'Bootstrap', 'CSS'],
      github: '',
      live: ''
    },
    {
      icon: <FiShoppingBag />,
      category: 'Web Application',
      title: 'E-Commerce Platform',
      description:
        'An online shopping application concept with product displays, shopping features and a user-friendly interface.',
      technologies: ['React', 'JavaScript', 'Bootstrap'],
      github: '',
      live: ''
    },
    {
      icon: <FiShield />,
      category: 'Dashboard Application',
      title: 'Security Incident Dashboard',
      description:
        'A dashboard concept for organising security incident information, monitoring activity and presenting operational insights.',
      technologies: ['React', 'Python', 'Django'],
      github: '',
      live: ''
    }
  ];

  return (
    <section className="portfolio-section section-padding" id="portfolio">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label">MY RECENT WORK</span>
          <h2 className="section-heading">
            Featured <span className="text-accent">Projects</span>
          </h2>
          <p className="section-subtitle">
            A selection of project concepts demonstrating my
            interests in web development and digital solutions.
          </p>
        </div>

        <div className="row g-4">
          {projects.map((project, index) => (
            <div className="col-lg-4 col-md-6" key={project.title}>
              <div className="portfolio-card">
                <div className={`portfolio-preview preview-${index + 1}`}>
                  <div className="preview-icon">
                    {project.icon}
                  </div>
                  <span>{project.category}</span>
                </div>

                <div className="portfolio-content">
                  <h3>{project.title}</h3>

                  <p>{project.description}</p>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>{technology}</span>
                    ))}
                  </div>

                  <div className="project-links">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="View GitHub project"
                      >
                        <FiGithub /> GitHub
                      </a>
                    )}

                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <FiExternalLink /> Live Demo
                      </a>
                    )}

                    {!project.github && !project.live && (
                      <span className="project-status">
                        Project link coming soon
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Portfolio;
