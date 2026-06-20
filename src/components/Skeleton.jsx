export function SkeletonCard() {
  return (
    <div className="skeleton-card" aria-hidden="true">
      <div className="skeleton skeleton-image" />
      <div className="skeleton skeleton-text skeleton-text--title" />
      <div className="skeleton skeleton-text skeleton-text--short" />
    </div>
  );
}

export function SkeletonList({ count = 3 }) {
  return (
    <div className="row g-4">
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="col-12 col-sm-6 col-lg-4">
          <SkeletonCard />
        </div>
      ))}
    </div>
  );
}

export function SkeletonSkill() {
  return (
    <div className="skeleton-skill" aria-hidden="true">
      <div className="skeleton skeleton-text skeleton-text--title" />
      <div className="skeleton skeleton-bar" />
    </div>
  );
}
