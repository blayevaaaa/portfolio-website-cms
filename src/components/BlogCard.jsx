import { Link } from 'react-router-dom';
import { useScrollReveal } from '../hooks/useScrollReveal';

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export default function BlogCard({ post }) {
  const revealRef = useScrollReveal();

  return (
    <article ref={revealRef} className="blog-card scroll-reveal">
      <Link to={`/blog/${post.id}`} className="blog-card__link">
        <time className="blog-card__date" dateTime={post.date}>
          {formatDate(post.date)}
        </time>
        <h3 className="blog-card__title">{post.title}</h3>
        <p className="blog-card__excerpt">{post.excerpt}</p>
        <span className="blog-card__read-more">Read more &rarr;</span>
      </Link>
    </article>
  );
}

export { formatDate };
