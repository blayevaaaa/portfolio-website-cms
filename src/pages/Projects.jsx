import { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { useSkeletonDelay } from '../hooks/useSkeletonDelay';
import ProjectCard from '../components/ProjectCard';
import Lightbox from '../components/Lightbox';
import { SkeletonList } from '../components/Skeleton';

export default function Projects() {
  usePageTitle('Projects');
  const { projects } = useAppContext();
  const loading = useSkeletonDelay(700);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const openLightbox = (project) => {
    const index = projects.findIndex((p) => p.id === project.id);
    setLightboxIndex(index);
  };

  const closeLightbox = () => setLightboxIndex(null);

  const goPrev = () => {
    setLightboxIndex((i) => (i > 0 ? i - 1 : projects.length - 1));
  };

  const goNext = () => {
    setLightboxIndex((i) => (i < projects.length - 1 ? i + 1 : 0));
  };

  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header">
          <h1>Projects</h1>
          <p>A gallery of my design work — click any project to view details.</p>
        </header>

        {loading ? (
          <SkeletonList count={6} />
        ) : (
          <div className="row g-4">
            {projects.map((project) => (
              <div key={project.id} className="col-12 col-sm-6 col-lg-4 col-xl-3">
                <ProjectCard project={project} onClick={openLightbox} />
              </div>
            ))}
          </div>
        )}

        {!loading && projects.length === 0 && (
          <p className="empty-state">No projects yet. Add some from the admin panel.</p>
        )}
      </div>

      <Lightbox
        items={projects}
        currentIndex={lightboxIndex}
        onClose={closeLightbox}
        onPrev={goPrev}
        onNext={goNext}
      />
    </section>
  );
}
