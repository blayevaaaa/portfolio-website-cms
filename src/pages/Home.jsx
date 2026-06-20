import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { ProjectCardLink } from '../components/ProjectCard';

export default function Home() {
  usePageTitle('Home');
  const { projects, profile, home } = useAppContext();
  const featured = projects.slice(0, 3);
  const heroRef = useScrollReveal();
  const aboutRef = useScrollReveal();

  return (
    <>
      <section ref={heroRef} className="hero scroll-reveal">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-lg-7">
              <p className="hero__eyebrow">{home.heroEyebrow}</p>
              <h1 className="hero__title">
                {home.heroTitlePrefix} <span>{profile.fullName}</span>
              </h1>
              <p className="hero__text">{home.heroText}</p>
              <div className="hero__actions">
                <Link to="/projects" className="btn btn-primary-custom">
                  View Projects
                </Link>
                <Link to="/contact" className="btn btn-outline-custom">
                  Get in Touch
                </Link>
              </div>
            </div>
            <div className="col-lg-5">
              <div className="hero__visual">
                <img
                  src={profile.heroImageUrl}
                  alt={`${profile.fullName} working at a design desk`}
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section ref={aboutRef} className="section scroll-reveal">
        <div className="container">
          <div className="section-header">
            <h2>{home.aboutHeading}</h2>
            <p>{home.aboutText}</p>
          </div>
          <p className="text-center">
            <Link to="/about" className="link-arrow">
              Learn more about me &rarr;
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--alt">
        <div className="container">
          <div className="section-header">
            <h2>{home.featuredTitle}</h2>
            <p>{home.featuredText}</p>
          </div>
          <div className="row g-4">
            {featured.map((project) => (
              <div key={project.id} className="col-12 col-md-6 col-lg-4">
                <ProjectCardLink project={project} />
              </div>
            ))}
          </div>
          <p className="text-center mt-4">
            <Link to="/projects" className="btn btn-outline-custom">
              See All Projects
            </Link>
          </p>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container text-center">
          <h2>{home.ctaTitle}</h2>
          <p>{home.ctaText}</p>
          <Link to="/contact" className="btn btn-primary-custom">
            Contact Me
          </Link>
        </div>
      </section>
    </>
  );
}
