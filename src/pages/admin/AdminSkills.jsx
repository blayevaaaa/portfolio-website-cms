import { useState } from 'react';
import { usePageTitle } from '../../hooks/usePageTitle';
import { useAppContext } from '../../context/AppContext';

const emptyForm = { name: '', level: 50 };

export default function AdminSkills() {
  usePageTitle('Manage Skills');
  const { skills, addSkill, updateSkill, deleteSkill } = useAppContext();
  const [form, setForm] = useState(emptyForm);
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const openAdd = () => {
    setForm(emptyForm);
    setEditId(null);
    setShowForm(true);
  };

  const openEdit = (skill) => {
    setForm({ name: skill.name, level: skill.level });
    setEditId(skill.id);
    setShowForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const data = { name: form.name, level: Number(form.level) };
    if (editId) {
      updateSkill(editId, data);
    } else {
      addSkill(data);
    }
    setShowForm(false);
    setForm(emptyForm);
    setEditId(null);
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this skill?')) {
      deleteSkill(id);
    }
  };

  return (
    <div>
      <header className="admin-page-header admin-page-header--row">
        <div>
          <h1>Skills Manager</h1>
          <p>Add, edit, or remove skills and proficiency levels.</p>
        </div>
        <button type="button" className="btn btn-primary-custom" onClick={openAdd}>
          + Add Skill
        </button>
      </header>

      {showForm && (
        <form className="admin-form" onSubmit={handleSubmit}>
          <h3>{editId ? 'Edit Skill' : 'New Skill'}</h3>
          <div className="row g-3">
            <div className="col-md-8">
              <label htmlFor="name">Name</label>
              <input
                id="name"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                required
              />
            </div>
            <div className="col-md-4">
              <label htmlFor="level">Level (0–100)</label>
              <input
                id="level"
                type="number"
                min="0"
                max="100"
                value={form.level}
                onChange={(e) => setForm({ ...form, level: e.target.value })}
                required
              />
            </div>
          </div>
          <div className="admin-form__actions">
            <button type="submit" className="btn btn-primary-custom">
              {editId ? 'Save Changes' : 'Add Skill'}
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
              <th>Name</th>
              <th>Level</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {skills.map((s) => (
              <tr key={s.id}>
                <td>{s.name}</td>
                <td>{s.level}%</td>
                <td className="admin-table__actions">
                  <button type="button" className="btn-sm btn-edit" onClick={() => openEdit(s)}>
                    Edit
                  </button>
                  <button type="button" className="btn-sm btn-delete" onClick={() => handleDelete(s.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {skills.length === 0 && <p className="empty-state">No skills yet.</p>}
      </div>
    </div>
  );
}
