import { Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function About() {
  usePageTitle('About');
  const { profile, about } = useAppContext();
  const bioRef = useScrollReveal();
  const bgRef = useScrollReveal();

  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header">
          <h1>{about.heading}</h1>
          <p>{about.subtitle}</p>
        </header>

        <div ref={bioRef} className="about-grid scroll-reveal">
          <div className="about-grid__photo">
            <img
              src={profile.aboutImageUrl}
              alt={`Portrait of ${profile.fullName}, graphic designer`}
              loading="lazy"
            />
          </div>
          <div className="about-grid__bio">
            <h2>{about.bioHeading}</h2>
            <p>{about.bioParagraph1}</p>
            <p>{about.bioParagraph2}</p>
            <p>{about.bioParagraph3}</p>
            <Link to="/cv" className="btn btn-primary-custom">
              View My CV
            </Link>
          </div>
        </div>

        <div ref={bgRef} className="about-background scroll-reveal">
          <h2>{about.backgroundHeading}</h2>
          <div className="row g-4">
            <div className="col-md-6">
              <article className="info-card">
                <h3>{about.educationHeading}</h3>
                <p>
                  <strong>{about.education1Title}</strong>
                  <br />
                  {about.education1Sub}
                </p>
                <p>
                  <strong>{about.education2Title}</strong>
                  <br />
                  {about.education2Sub}
                </p>
              </article>
            </div>
            <div className="col-md-6">
              <article className="info-card">
                <h3>{about.experienceHeading}</h3>
                <p>
                  <strong>{about.experience1Title}</strong> — {about.experience1Sub}
                  <br />
                  {about.experience1Text}
                </p>
                <p>
                  <strong>{about.experience2Title}</strong> — {about.experience2Sub}
                  <br />
                  {about.experience2Text}
                </p>
              </article>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
