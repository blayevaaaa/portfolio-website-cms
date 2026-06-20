import { useState } from 'react';
import { usePageTitle } from '../../hooks/usePageTitle';
import { useAppContext } from '../../context/AppContext';

const emptyForm = { title: '', description: '', imageUrl: '', category: '', date: '' };

export default function AdminProjects() {
  usePageTitle('Manage Projects');
  const { projects, addProject, updateProject, deleteProject } = useAppContext();
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const openAdd = () => {
    setForm({ ...emptyForm, date: new Date().toISOString().split('T')[0] });
    setEditId(null);
    setShowForm(true);
  };

  const openEdit = (project) => {
    setForm({
      title: project.title,
      description: project.description,
      imageUrl: project.imageUrl,
      category: project.category,
      date: project.date,
    });
    setEditId(project.id);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (editId) {
      updateProject(editId, form);
    } else {
      addProject(form);
    }
    setShowForm(false);
    setForm(emptyForm);
    setEditId(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this project?')) {
      deleteProject(id);
    }
  };

  return (
    <div>
      <header className="admin-page-header admin-page-header--row">
        <div>
          <h1>Projects Manager</h1>
          <p>Add, edit, or remove portfolio projects.</p>
        </div>
        <button type="button" className="btn btn-primary-custom" onClick={openAdd}>
          + Add Project
        </button>
      </header>

      {showForm && (
        <form className="admin-form" onSubmit={handleSubmit}>
          <h3>{editId ? 'Edit Project' : 'New Project'}</h3>
          <div className="row g-3">
            <div className="col-md-6">
              <label htmlFor="title">Title</label>
              <input
                id="title"
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                required
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="category">Category</label>
              <input
                id="category"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                required
              />
            </div>
            <div className="col-md-6">
              <label htmlFor="imageUrl">Image URL</label>
              <input
                id="imageUrl"
                value={form.imageUrl}
                onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
                required
              />
            </div>
            <div className="col-md-6">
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
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                rows="3"
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                required
              />
            </div>
          </div>
          <div className="admin-form__actions">
            <button type="submit" className="btn btn-primary-custom">
              {editId ? 'Save Changes' : 'Add Project'}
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
              <th>Category</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((p) => (
              <tr key={p.id}>
                <td>{p.title}</td>
                <td>{p.category}</td>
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
        {projects.length === 0 && <p className="empty-state">No projects yet.</p>}
      </div>
    </div>
  );
}
