import { useAppContext } from '../context/AppContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { useSkeletonDelay } from '../hooks/useSkeletonDelay';
import BlogCard from '../components/BlogCard';
import { SkeletonList } from '../components/Skeleton';

export default function Blog() {
  usePageTitle('Blog');
  const { blogPosts } = useAppContext();
  const loading = useSkeletonDelay(750);

  const sorted = [...blogPosts].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  return (
    <section className="page-section">
      <div className="container">
        <header className="page-header">
          <h1>Blog</h1>
          <p>Thoughts on design, process, and creative work.</p>
        </header>

        {loading ? (
          <SkeletonList count={3} />
        ) : (
          <div className="row g-4">
            {sorted.map((post) => (
              <div key={post.id} className="col-12 col-md-6 col-lg-4">
                <BlogCard post={post} />
              </div>
            ))}
          </div>
        )}

        {!loading && blogPosts.length === 0 && (
          <p className="empty-state">No blog posts yet.</p>
        )}
      </div>
    </section>
  );
}
