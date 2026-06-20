import { useState } from 'react';
import { usePageTitle } from '../../hooks/usePageTitle';
import { useAppContext } from '../../context/AppContext';

const emptyForm = { title: '', content: '', excerpt: '', date: '' };

export default function AdminBlog() {
  usePageTitle('Manage Blog');
  const { blogPosts, addBlogPost, updateBlogPost, deleteBlogPost } = useAppContext();
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const openAdd = () => {
    setForm({ ...emptyForm, date: new Date().toISOString().split('T')[0] });
    setEditId(null);
    setShowForm(true);
  };

  const openEdit = (post) => {
    setForm({
      title: post.title,
      content: post.content,
      excerpt: post.excerpt,
      date: post.date,
    });
    setEditId(post.id);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      updateBlogPost(editId, form);
    } else {
      addBlogPost(form);
    }
    setShowForm(false);
    setForm(emptyForm);
    setEditId(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this blog post?')) {
      deleteBlogPost(id);
    }
  };

  return (
    <div>
      <header className="admin-page-header admin-page-header--row">
        <div>
          <h1>Blog Manager</h1>
          <p>Add, edit, or remove blog posts.</p>
        </div>
        <button type="button" className="btn btn-primary-custom" onClick={openAdd}>
          + Add Post
        </button>
      </header>

      {showForm && (
        <form className="admin-form" onSubmit={handleSubmit}>
          <h3>{editId ? 'Edit Post' : 'New Post'}</h3>
          <div className="row g-3">
            <div className="col-md-8">
              <label htmlFor="title">Title</label>
              <input
                id="title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>
            <div className="col-md-4">
              <label htmlFor="date">Date</label>
              <input
                id="date"
                type="date"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                required
              />
            </div>
            <div className="col-12">
              <label htmlFor="excerpt">Excerpt</label>
              <textarea
                id="excerpt"
                rows="2"
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                required
              />
            </div>
            <div className="col-12">
              <label htmlFor="content">Content</label>
              <textarea
                id="content"
                rows="8"
                value={form.content}
                onChange={(e) => setForm({ ...form, content: e.target.value })}
                required
              />
              <small className="form-hint">Separate paragraphs with a blank line.</small>
            </div>
          </div>
          <div className="admin-form__actions">
            <button type="submit" className="btn btn-primary-custom">
              {editId ? 'Save Changes' : 'Add Post'}
            </button>
            <button type="button" className="btn btn-outline-custom" onClick={() => setShowForm(false)}>
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="admin-table-wrap">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {blogPosts.map((p) => (
              <tr key={p.id}>
                <td>{p.title}</td>
                <td>{p.date}</td>
                <td className="admin-table__actions">
                  <button type="button" className="btn-sm btn-edit" onClick={() => openEdit(p)}>
                    Edit
                  </button>
                  <button type="button" className="btn-sm btn-delete" onClick={() => handleDelete(p.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {blogPosts.length === 0 && <p className="empty-state">No blog posts yet.</p>}
      </div>
    </div>
  );
}
