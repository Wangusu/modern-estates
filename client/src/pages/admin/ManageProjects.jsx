import { useEffect, useState } from 'react';
import api from '../../api/axios';

const EMPTY = {
  title: '',
  category: 'Interior Design',
  description: '',
  location: '',
  renderImage: '',
  executionImage: '',
  featured: false,
  published: true,
};

const CATEGORIES = ['Interior Design', 'Renovation', 'Construction', 'Hospitality', 'Commercial'];

export default function ManageProjects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    api.get('/projects')
      .then((res) => setProjects(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const startNew = () => {
    setForm(EMPTY);
    setEditing('new');
    setError('');
  };

  const startEdit = (project) => {
    setForm({
      title: project.title || '',
      category: project.category || 'Interior Design',
      description: project.description || '',
      location: project.location || '',
      renderImage: project.renderImage || '',
      executionImage: project.executionImage || '',
      featured: project.featured ?? false,
      published: project.published ?? true,
    });
    setEditing(project._id);
    setError('');
  };

  const cancel = () => {
    setEditing(null);
    setForm(EMPTY);
    setError('');
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editing === 'new') {
        await api.post('/projects', form);
      } else {
        await api.put(`/projects/${editing}`, form);
      }
      cancel();
      load();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save');
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id) => {
    if (!confirm('Delete this project?')) return;
    try {
      await api.delete(`/projects/${id}`);
      load();
    } catch {
      alert('Failed to delete');
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
        <div>
          <p className="text-xs tracking-widest uppercase text-gold mb-2">Portfolio</p>
          <h1 className="font-serif text-4xl text-charcoal">Projects</h1>
          <p className="text-gray-500 mt-2 text-sm">{projects.length} projects</p>
        </div>
        {!editing && (
          <button
            onClick={startNew}
            className="bg-gold hover:bg-gold-dark text-white px-6 py-3 text-xs font-medium tracking-widest uppercase rounded-sm transition-colors"
          >
            + Add Project
          </button>
        )}
      </div>

      {/* Form */}
      {editing && (
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8 border-t-4 border-gold">
          <h2 className="font-serif text-2xl text-charcoal mb-6">
            {editing === 'new' ? 'New Project' : 'Edit Project'}
          </h2>

          {error && (
            <div className="bg-red-100 text-red-700 p-4 rounded mb-6 text-sm">{error}</div>
          )}

          <form onSubmit={save} className="space-y-6">
            <div className="grid md:grid-cols-3 gap-5">
              <div className="md:col-span-2">
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Title *</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                  className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm"
                />
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Category</label>
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm bg-white"
                >
                  {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-5">
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Location</label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm"
                  placeholder="Nungwi, Zanzibar"
                />
              </div>
            </div>

            <div>
              <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows="3"
                className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm resize-none"
              />
            </div>

            {/* Images grid */}
            <div className="grid md:grid-cols-2 gap-5">
              {/* Render */}
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                  3D Render Image URL
                </label>
                <input
                  type="url"
                  value={form.renderImage}
                  onChange={(e) => setForm({ ...form, renderImage: e.target.value })}
                  placeholder="https://..."
                  className="w-full border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none rounded-sm mb-3"
                />
                {form.renderImage && (
                  <div className="aspect-video rounded overflow-hidden bg-gray-100">
                    <img src={form.renderImage} alt="Render preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>

              {/* Execution */}
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                  Execution Image URL
                </label>
                <input
                  type="url"
                  value={form.executionImage}
                  onChange={(e) => setForm({ ...form, executionImage: e.target.value })}
                  placeholder="https://..."
                  className="w-full border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none rounded-sm mb-3"
                />
                {form.executionImage && (
                  <div className="aspect-video rounded overflow-hidden bg-gray-100">
                    <img src={form.executionImage} alt="Execution preview" className="w-full h-full object-cover" />
                  </div>
                )}
              </div>
            </div>

            {/* Flags */}
            <div className="flex flex-wrap gap-6">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                  className="w-4 h-4 accent-gold"
                />
                <span className="text-sm text-charcoal">Featured on homepage</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) => setForm({ ...form, published: e.target.checked })}
                  className="w-4 h-4 accent-gold"
                />
                <span className="text-sm text-charcoal">Published</span>
              </label>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-3">
              <button
                type="submit"
                disabled={saving}
                className="bg-gold hover:bg-gold-dark text-white px-6 py-3 text-xs font-medium tracking-widest uppercase rounded-sm transition-colors disabled:opacity-50"
              >
                {saving ? 'Saving...' : editing === 'new' ? 'Create Project' : 'Save Changes'}
              </button>
              <button
                type="button"
                onClick={cancel}
                className="border border-gray-300 text-gray-600 hover:border-charcoal hover:text-charcoal px-6 py-3 text-xs font-medium tracking-widest uppercase rounded-sm transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* List */}
      {loading ? (
        <p className="text-gray-400 py-12 text-center">Loading...</p>
      ) : projects.length === 0 ? (
        <div className="bg-white p-12 rounded-lg shadow-sm text-center">
          <p className="text-gray-400 mb-4">No projects yet.</p>
          <button onClick={startNew} className="text-gold hover:underline text-sm tracking-widest uppercase">
            + Add First Project
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {projects.map((p) => (
            <div key={p._id} className="bg-white rounded-lg shadow-sm p-4 border-l-4 border-gold">
              <div className="flex gap-4">
                {/* Dual thumb */}
                <div className="flex gap-1 flex-shrink-0">
                  <div className="w-20 h-20 rounded overflow-hidden bg-gray-100 relative">
                    {p.renderImage && <img src={p.renderImage} alt="" className="w-full h-full object-cover" />}
                    <span className="absolute bottom-0 left-0 right-0 bg-charcoal/80 text-white text-[9px] text-center py-0.5 tracking-widest">
                      RENDER
                    </span>
                  </div>
                  <div className="w-20 h-20 rounded overflow-hidden bg-gray-100 relative">
                    {p.executionImage && <img src={p.executionImage} alt="" className="w-full h-full object-cover" />}
                    <span className="absolute bottom-0 left-0 right-0 bg-gold/90 text-white text-[9px] text-center py-0.5 tracking-widest">
                      BUILT
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h3 className="font-serif text-lg text-charcoal truncate">{p.title}</h3>
                    <span className="text-xs bg-charcoal/10 text-charcoal px-2 py-0.5 rounded-full">
                      {p.category}
                    </span>
                    {p.featured && (
                      <span className="text-xs bg-gold text-white px-2 py-0.5 rounded-full">★</span>
                    )}
                  </div>
                  <p className="text-xs text-gray-500 mb-1">{p.location}</p>
                  <p className="text-sm text-gray-600 line-clamp-2">{p.description}</p>
                </div>

                {/* Actions */}
                <div className="flex flex-col gap-1 flex-shrink-0">
                  <button onClick={() => startEdit(p)} className="text-xs tracking-widest uppercase text-charcoal hover:text-gold px-3 py-1">
                    Edit
                  </button>
                  <button onClick={() => remove(p._id)} className="text-xs tracking-widest uppercase text-red-500 hover:text-red-700 px-3 py-1">
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}