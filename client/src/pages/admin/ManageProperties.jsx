import { useEffect, useState } from 'react';
import api from '../../api/axios';

const EMPTY = {
  title: '',
  type: 'Villa',
  status: 'For Sale',
  price: '',
  currency: 'USD',
  location: '',
  bedrooms: 0,
  bathrooms: 0,
  area: 0,
  description: '',
  features: [],
  images: [],
  featured: false,
  published: true,
};

const TYPES = ['Apartment', 'Villa', 'Commercial', 'Land', 'Office'];
const STATUSES = ['For Sale', 'For Rent', 'Sold', 'Rented'];

export default function ManageProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Feature input + image URL input (simpler than Cloudinary for now)
  const [featureInput, setFeatureInput] = useState('');
  const [imageInput, setImageInput] = useState('');

  const load = () => {
    setLoading(true);
    api.get('/properties')
      .then((res) => setProperties(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const startNew = () => {
    setForm(EMPTY);
    setEditing('new');
    setError('');
  };

  const startEdit = (property) => {
    setForm({
      title: property.title || '',
      type: property.type || 'Villa',
      status: property.status || 'For Sale',
      price: property.price || '',
      currency: property.currency || 'USD',
      location: property.location || '',
      bedrooms: property.bedrooms || 0,
      bathrooms: property.bathrooms || 0,
      area: property.area || 0,
      description: property.description || '',
      features: property.features || [],
      images: property.images || [],
      featured: property.featured ?? false,
      published: property.published ?? true,
    });
    setEditing(property._id);
    setError('');
  };

  const cancel = () => {
    setEditing(null);
    setForm(EMPTY);
    setError('');
    setFeatureInput('');
    setImageInput('');
  };

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      const payload = { ...form, price: Number(form.price) || 0 };
      if (editing === 'new') {
        await api.post('/properties', payload);
      } else {
        await api.put(`/properties/${editing}`, payload);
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
    if (!confirm('Delete this property?')) return;
    try {
      await api.delete(`/properties/${id}`);
      load();
    } catch {
      alert('Failed to delete');
    }
  };

  const addFeature = () => {
    if (!featureInput.trim()) return;
    setForm({ ...form, features: [...form.features, featureInput.trim()] });
    setFeatureInput('');
  };

  const removeFeature = (i) => {
    setForm({ ...form, features: form.features.filter((_, idx) => idx !== i) });
  };

  const addImage = () => {
    if (!imageInput.trim()) return;
    setForm({ ...form, images: [...form.images, imageInput.trim()] });
    setImageInput('');
  };

  const removeImage = (i) => {
    setForm({ ...form, images: form.images.filter((_, idx) => idx !== i) });
  };

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex flex-wrap justify-between items-center mb-8 gap-4">
        <div>
          <p className="text-xs tracking-widest uppercase text-gold mb-2">Listings</p>
          <h1 className="font-serif text-4xl text-charcoal">Properties</h1>
          <p className="text-gray-500 mt-2 text-sm">{properties.length} properties</p>
        </div>
        {!editing && (
          <button
            onClick={startNew}
            className="bg-gold hover:bg-gold-dark text-white px-6 py-3 text-xs font-medium tracking-widest uppercase rounded-sm transition-colors"
          >
            + Add Property
          </button>
        )}
      </div>

      {/* Form */}
      {editing && (
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8 border-t-4 border-gold">
          <h2 className="font-serif text-2xl text-charcoal mb-6">
            {editing === 'new' ? 'New Property' : 'Edit Property'}
          </h2>

          {error && (
            <div className="bg-red-100 text-red-700 p-4 rounded mb-6 text-sm">{error}</div>
          )}

          <form onSubmit={save} className="space-y-6">
            {/* Row 1: Title + Type + Status */}
            <div className="grid md:grid-cols-3 gap-5">
              <div className="md:col-span-1">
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
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Type *</label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm bg-white"
                >
                  {TYPES.map((t) => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Status *</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm bg-white"
                >
                  {STATUSES.map((s) => <option key={s}>{s}</option>)}
                </select>
              </div>
            </div>

            {/* Row 2: Price + Currency + Location */}
            <div className="grid md:grid-cols-3 gap-5">
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Price *</label>
                <input
                  type="number"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  required
                  className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm"
                />
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Currency</label>
                <select
                  value={form.currency}
                  onChange={(e) => setForm({ ...form, currency: e.target.value })}
                  className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm bg-white"
                >
                  <option>USD</option>
                  <option>TZS</option>
                  <option>EUR</option>
                </select>
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Location *</label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  required
                  className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm"
                  placeholder="Nungwi, Zanzibar"
                />
              </div>
            </div>

            {/* Row 3: Beds + Baths + Area */}
            <div className="grid grid-cols-3 gap-5">
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Bedrooms</label>
                <input
                  type="number"
                  value={form.bedrooms}
                  onChange={(e) => setForm({ ...form, bedrooms: Number(e.target.value) })}
                  className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm"
                />
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Bathrooms</label>
                <input
                  type="number"
                  value={form.bathrooms}
                  onChange={(e) => setForm({ ...form, bathrooms: Number(e.target.value) })}
                  className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm"
                />
              </div>
              <div>
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Area (m²)</label>
                <input
                  type="number"
                  value={form.area}
                  onChange={(e) => setForm({ ...form, area: Number(e.target.value) })}
                  className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Description</label>
              <textarea
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                rows="4"
                className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm resize-none"
              />
            </div>

            {/* Features */}
            <div>
              <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">Features</label>
              <div className="flex gap-2 mb-3">
                <input
                  type="text"
                  value={featureInput}
                  onChange={(e) => setFeatureInput(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addFeature(); } }}
                  placeholder="Private Pool, Sea View, AC..."
                  className="flex-1 border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none rounded-sm"
                />
                <button
                  type="button"
                  onClick={addFeature}
                  className="bg-charcoal text-white px-5 py-2.5 text-xs tracking-widest uppercase rounded-sm"
                >
                  Add
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {form.features.map((f, i) => (
                  <span key={i} className="bg-cream border border-gray-200 px-3 py-1.5 text-xs rounded-full flex items-center gap-2">
                    {f}
                    <button type="button" onClick={() => removeFeature(i)} className="text-red-500 hover:text-red-700">×</button>
                  </span>
                ))}
              </div>
            </div>

            {/* Images */}
            <div>
              <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                Images (paste image URLs)
              </label>
              <div className="flex gap-2 mb-3">
                <input
                  type="url"
                  value={imageInput}
                  onChange={(e) => setImageInput(e.target.value)}
                  placeholder="https://images.unsplash.com/..."
                  className="flex-1 border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none rounded-sm"
                />
                <button
                  type="button"
                  onClick={addImage}
                  className="bg-charcoal text-white px-5 py-2.5 text-xs tracking-widest uppercase rounded-sm"
                >
                  Add
                </button>
              </div>
              {form.images.length > 0 && (
                <div className="grid grid-cols-3 md:grid-cols-4 gap-3">
                  {form.images.map((img, i) => (
                    <div key={i} className="relative group rounded overflow-hidden aspect-square">
                      <img src={img} alt="" className="w-full h-full object-cover" />
                      <button
                        type="button"
                        onClick={() => removeImage(i)}
                        className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              )}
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
                <span className="text-sm text-charcoal">Published (visible on website)</span>
              </label>
            </div>

            {/* Actions */}
            <div className="flex gap-3 pt-3">
              <button
                type="submit"
                disabled={saving}
                className="bg-gold hover:bg-gold-dark text-white px-6 py-3 text-xs font-medium tracking-widest uppercase rounded-sm transition-colors disabled:opacity-50"
              >
                {saving ? 'Saving...' : editing === 'new' ? 'Create Property' : 'Save Changes'}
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
      ) : properties.length === 0 ? (
        <div className="bg-white p-12 rounded-lg shadow-sm text-center">
          <p className="text-gray-400 mb-4">No properties yet.</p>
          <button onClick={startNew} className="text-gold hover:underline text-sm tracking-widest uppercase">
            + Add First Property
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {properties.map((p) => (
            <div
              key={p._id}
              className="bg-white rounded-lg shadow-sm p-4 flex items-center gap-5 border-l-4 border-gold"
            >
              {/* Thumb */}
              <div className="w-24 h-20 rounded overflow-hidden flex-shrink-0 bg-gray-100">
                {p.images[0] ? (
                  <img src={p.images[0]} alt={p.title} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">No image</div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <h3 className="font-serif text-lg text-charcoal truncate">{p.title}</h3>
                  <span className="text-xs bg-gold/10 text-gold px-2 py-0.5 rounded-full">
                    {p.status}
                  </span>
                  {p.featured && (
                    <span className="text-xs bg-charcoal text-white px-2 py-0.5 rounded-full">★ Featured</span>
                  )}
                  {!p.published && (
                    <span className="text-xs bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full">Draft</span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mb-1">
                  {p.type} · {p.location}
                </p>
                <p className="text-sm font-semibold text-gold">
                  {p.currency} {p.price.toLocaleString()}
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-2 flex-shrink-0">
                <button
                  onClick={() => startEdit(p)}
                  className="text-xs tracking-widest uppercase text-charcoal hover:text-gold px-3 py-2"
                >
                  Edit
                </button>
                <button
                  onClick={() => remove(p._id)}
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