import { useEffect, useState } from 'react';
import api from '../../api/axios';

const EMPTY = { title: '', description: '', icon: '', order: 0, published: true };

export default function ManageServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null); // null | 'new' | service._id
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = () => {
    setLoading(true);
    api.get('/services')
      .then((res) => setServices(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const startNew = () => {
    setForm({ ...EMPTY, order: services.length + 1 });
    setEditing('new');
    setError('');
  };

  const startEdit = (service) => {
    setForm({
      title: service.title || '',
      description: service.description || '',
      icon: service.icon || '',
      order: service.order || 0,
      published: service.published ?? true,
    });
    setEditing(service._id);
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
        await api.post('/services', form);
      } else {
        await api.put(`/services/${editing}`, form);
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
    if (!confirm('Delete this service?')) return;
    try {
      await api.delete(`/services/${id}`);
      load();
    } catch (err) {
      alert('Failed to delete');
    }
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
        <div>
          <p className="text-xs tracking-widest uppercase text-gold mb-2">Content</p>
          <h1 className="font-serif text-4xl text-charcoal">Services</h1>
          <p className="text-gray-500 mt-2 text-sm">{services.length} services</p>
        </div>
        {!editing && (
          <button
            onClick={startNew}
            className="bg-gold hover:bg-gold-dark text-white px-6 py-3 text-xs font-medium tracking-widest uppercase rounded-sm transition-colors"
          >
            + Add Service
          </button>
        )}
      </div>

      {/* Form */}
      {editing && (
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8 border-t-4 border-gold">
          <h2 className="font-serif text-2xl text-charcoal mb-6">
            {editing === 'new' ? 'New Service' : 'Edit Service'}
          </h2>

          {error && (
            <div className="bg-red-100 text-red-700 p-4 rounded mb-6 text-sm">{error}</div>
          )}

          <form onSubmit={save} className="space-y-5">
            <div className="grid md:grid-cols-3 gap-5">
              <div className="md:col-span-2">
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  required
                  className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm"
                />
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                  Order
                </label>
                <input
                  type="number"
                  value={form.order}
                  onChange={(e) => setForm({ ...form, order: Number(e.target.value) })}
                  className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                Description
              </label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows="3"
                className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm resize-none"
              />
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="published"
                checked={form.published}
                onChange={(e) => setForm({ ...form, published: e.target.checked })}
                className="w-4 h-4 accent-gold"
              />
              <label htmlFor="published" className="text-sm text-charcoal">
                Published (visible on website)
              </label>
            </div>

            <div className="flex gap-3 pt-3">
              <button
                type="submit"
                disabled={saving}
                className="bg-gold hover:bg-gold-dark text-white px-6 py-3 text-xs font-medium tracking-widest uppercase rounded-sm transition-colors disabled:opacity-50"
              >
                {saving ? 'Saving...' : editing === 'new' ? 'Create Service' : 'Save Changes'}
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
      ) : services.length === 0 ? (
        <div className="bg-white p-12 rounded-lg shadow-sm text-center">
          <p className="text-gray-400 mb-4">No services yet.</p>
          <button onClick={startNew} className="text-gold hover:underline text-sm tracking-widest uppercase">
            + Create First Service
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {services.map((service) => (
            <div
              key={service._id}
              className="bg-white rounded-lg shadow-sm p-5 flex items-center justify-between gap-4 border-l-4 border-gold"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <span className="text-xs text-gray-400 font-mono">
                    #{String(service.order).padStart(2, '0')}
                  </span>
                  <h3 className="font-serif text-lg text-charcoal truncate">
                    {service.title}
                  </h3>
                  {!service.published && (
                    <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">
                      Draft
                    </span>
                  )}
                </div>
                <p className="text-sm text-gray-500 truncate">{service.description}</p>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => startEdit(service)}
                  className="text-xs tracking-widest uppercase text-charcoal hover:text-gold px-3 py-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => remove(service._id)}
                  className="text-xs tracking-widest uppercase text-red-500 hover:text-red-700 px-3 py-2"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}