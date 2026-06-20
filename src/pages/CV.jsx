import { useAppContext } from '../context/AppContext';
import { usePageTitle } from '../hooks/usePageTitle';

export default function CV() {
  usePageTitle('CV');
  const { profile, cv } = useAppContext();

  return (
    <section className="page-section cv-page">
      <div className="container cv-container">
        <div className="cv-actions no-print">
          <button type="button" className="btn btn-primary-custom" onClick={() => window.print()}>
            Print / Save as PDF
          </button>
        </div>

        <article className="cv-document">
          <header className="cv-header">
            <h1>{profile.fullName}</h1>
            <p className="cv-header__title">{profile.title}</p>
            <ul className="cv-contact">
              <li>{profile.location}</li>
              <li>{profile.email}</li>
              <li>{profile.phone}</li>
              <li>{profile.website}</li>
            </ul>
          </header>

          <section className="cv-section">
            <h2>Profile</h2>
            <p>{cv.summary}</p>
          </section>

          <section className="cv-section">
            <h2>Experience</h2>
            <div className="cv-entry">
              <div className="cv-entry__header">
                <strong>Freelance Graphic Designer</strong>
                <span>2022 — Present</span>
              </div>
              <p className="cv-entry__sub">Self-employed, Remote & Baku</p>
              <ul>
                <li>Delivered branding projects for startups and small businesses</li>
                <li>Designed packaging, social media assets, and print collateral</li>
                <li>Managed client communication from brief to final delivery</li>
              </ul>
            </div>
            <div className="cv-entry">
              <div className="cv-entry__header">
                <strong>Junior Designer</strong>
                <span>2021 — 2022</span>
              </div>
              <p className="cv-entry__sub">Studio Nova, Baku</p>
              <ul>
                <li>Assisted senior designers on campaign and packaging projects</li>
                <li>Created social media templates and presentation decks</li>
                <li>Maintained brand asset libraries and style guides</li>
              </ul>
            </div>
          </section>

          <section className="cv-section">
            <h2>Education</h2>
            <div className="cv-entry">
              <div className="cv-entry__header">
                <strong>Information Technology</strong>
                <span>2023 — 2027</span>
              </div>
              <p className="cv-entry__sub">Azerbaijan University of Architecture and Construction</p>
            </div>
            <div className="cv-entry">
              <div className="cv-entry__header">
                <strong>Code Academy Graphic Design Certificate</strong>
                <span>2023</span>
              </div>
              <p className="cv-entry__sub">Code Academy</p>
            </div>
          </section>

          <section className="cv-section">
            <h2>Skills</h2>
            <ul className="cv-skills-list">
              <li>Adobe Illustrator</li>
              <li>Adobe Photoshop</li>
              <li>Figma</li>
              <li>Brand Identity</li>
              <li>Typography</li>
              <li>Print Design</li>
              <li>UI/UX Design</li>
              <li>Motion Graphics</li>
            </ul>
          </section>

          <section className="cv-section">
            <h2>Languages</h2>
            <ul className="cv-skills-list">
              <li>Azerbaijani — Native</li>
              <li>English — Intermediate</li>
              <li>Russian — Intermediate</li>
            </ul>
          </section>
        </article>
      </div>
    </section>
  );
}
