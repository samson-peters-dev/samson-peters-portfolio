
import {
  FiCode,
  FiMonitor,
  FiCpu,
  FiBriefcase,
  FiCheckCircle
} from 'react-icons/fi';

function Services() {
  const services = [
    {
      icon: <FiCode />,
      title: 'Full-Stack Web Development',
      description:
        'Development of modern, responsive and functional websites and web applications tailored to business needs.',
      features: [
        'Responsive website development',
        'React frontend development',
        'Python and Django backend',
        'Website maintenance and improvements'
      ]
    },
    {
      icon: <FiCpu />,
      title: 'AI-Assisted Creative Solutions',
      description:
        'Creative digital content and AI-assisted production workflows designed to help individuals and businesses communicate effectively.',
      features: [
        'AI-assisted content creation',
        'Creative visual production',
        'Digital content support',
        'AI-powered creative workflows'
      ]
    },
    {
      icon: <FiBriefcase />,
      title: 'Virtual Assistance & Digital Operations',
      description:
        'Organised administrative and digital support to help businesses manage everyday tasks and workflows.',
      features: [
        'Administrative support',
        'Online research',
        'Digital organisation',
        'Data and information management'
      ]
    }
  ];

  return (
    <section className="services-section section-padding" id="services">
      <div className="container">
        <div className="text-center mb-5">
          <span className="section-label">WHAT I DO</span>
          <h2 className="section-heading">
            My <span className="text-accent">Services</span>
          </h2>
          <p className="section-subtitle">
            Practical digital services designed to help businesses
            establish, improve and grow their online presence.
          </p>
        </div>

        <div className="row g-4">
          {services.map((service, index) => (
            <div className="col-lg-4 col-md-6" key={index}>
              <div className="service-card">
                <div className="service-icon">
                  {service.icon}
                </div>

                <h3>{service.title}</h3>

                <p className="service-description">
                  {service.description}
                </p>

                <ul className="service-features">
                  {service.features.map((feature) => (
                    <li key={feature}>
                      <FiCheckCircle />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                <a href="#contact" className="service-link">
                  Discuss a Project <FiMonitor />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Services;
