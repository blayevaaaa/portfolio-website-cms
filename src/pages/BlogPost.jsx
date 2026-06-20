import { Link, useParams } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { usePageTitle } from '../hooks/usePageTitle';
import { formatDate } from '../components/BlogCard';

export default function BlogPost() {
  const { id } = useParams();
  const { blogPosts } = useAppContext();
  const post = blogPosts.find((p) => p.id === id);

  usePageTitle(post ? post.title : 'Post Not Found');

  if (!post) {
    return (
      <section className="page-section">
        <div className="container text-center">
          <h1>Post Not Found</h1>
          <p>The blog post you&apos;re looking for doesn&apos;t exist.</p>
          <Link to="/blog" className="btn btn-primary-custom">
            Back to Blog
          </Link>
        </div>
      </section>
    );
  }

  const paragraphs = post.content.split('\n\n');

  return (
    <article className="page-section blog-post">
      <div className="container">
        <header className="blog-post__header">
          <Link to="/blog" className="blog-post__back no-print">
            &larr; Back to Blog
          </Link>
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <h1>{post.title}</h1>
          <p className="blog-post__excerpt">{post.excerpt}</p>
        </header>
        <div className="blog-post__content">
          {paragraphs.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </div>
    </article>
  );
}
