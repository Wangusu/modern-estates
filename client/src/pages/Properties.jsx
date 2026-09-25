import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const PROPERTY_TYPES = ['', 'Apartment', 'Villa', 'Commercial', 'Land', 'Office'];
const STATUSES = ['', 'For Sale', 'For Rent', 'Sold', 'Rented'];

export default function Properties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    status: '',
    type: '',
    search: '',
  });

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (filters.status) params.append('status', filters.status);
    if (filters.type) params.append('type', filters.type);
    if (filters.search) params.append('search', filters.search);

    api.get(`/properties?${params.toString()}`)
      .then((res) => setProperties(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [filters]);

  const clearFilters = () => setFilters({ status: '', type: '', search: '' });

  return (
    <>
      {/* Header */}
      <section className="bg-charcoal text-white py-20">
        <div className="container-custom text-center">
          <p className="text-xs tracking-widest uppercase text-gold mb-3">
            Explore Our Listings
          </p>
          <h1 className="font-serif text-5xl md:text-6xl tracking-widest">
            PROPERTIES
          </h1>
          <div className="divider-gold mt-6 mx-auto" />
          <p className="text-cream/60 max-w-2xl mx-auto mt-6">
            Discover exceptional properties for sale and rent across Zanzibar.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="bg-white border-b border-gray-200 sticky top-[72px] z-40">
        <div className="container-custom py-6">
          <div className="grid md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                Search
              </label>
              <input
                type="text"
                placeholder="Title or location..."
                value={filters.search}
                onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                className="w-full border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none rounded-sm"
              />
            </div>

            {/* Status */}
            <div>
              <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                Status
              </label>
              <select
                value={filters.status}
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
                className="w-full border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none rounded-sm bg-white"
              >
                {STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s || 'All Statuses'}
                  </option>
                ))}
              </select>
            </div>

            {/* Type */}
            <div>
              <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                Type
              </label>
              <select
                value={filters.type}
                onChange={(e) => setFilters({ ...filters, type: e.target.value })}
                className="w-full border border-gray-300 px-4 py-2.5 text-sm focus:border-gold focus:outline-none rounded-sm bg-white"
              >
                {PROPERTY_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t || 'All Types'}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
            <p>
              Showing <span className="text-gold font-semibold">{properties.length}</span>{' '}
              {properties.length === 1 ? 'property' : 'properties'}
            </p>
            {(filters.status || filters.type || filters.search) && (
              <button onClick={clearFilters} className="text-gold hover:underline">
                Clear filters
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="bg-cream section-padding">
        <div className="container-custom">
          {loading ? (
            <div className="text-center text-gray-400 py-12">Loading properties...</div>
          ) : properties.length === 0 ? (
            <div className="text-center py-20">
              <p className="font-serif text-3xl text-charcoal mb-4">
                No properties match your filters
              </p>
              <button
                onClick={clearFilters}
                className="text-gold hover:underline text-sm tracking-widest uppercase"
              >
                Clear filters
              </button>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {properties.map((property) => (
                <Link
                  key={property._id}
                  to={`/properties/${property.slug || property._id}`}
                  className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={property.images[0]}
                      alt={property.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 bg-gold text-white text-xs tracking-widest uppercase px-3 py-1.5">
                      {property.status}
                    </span>
                    {property.featured && (
                      <span className="absolute top-4 right-4 bg-charcoal text-white text-xs tracking-widest uppercase px-3 py-1.5">
                        ★ Featured
                      </span>
                    )}
                  </div>
                  <div className="p-6">
                    <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">
                      {property.type}
                    </p>
                    <h3 className="font-serif text-xl text-charcoal mb-3 group-hover:text-gold transition-colors">
                      {property.title}
                    </h3>
                    <p className="text-sm text-gray-500 mb-4">{property.location}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-500 mb-4 pb-4 border-b border-gray-100">
                      {property.bedrooms > 0 && <span>{property.bedrooms} Beds</span>}
                      {property.bathrooms > 0 && <span>·</span>}
                      {property.bathrooms > 0 && <span>{property.bathrooms} Baths</span>}
                      {property.area > 0 && <span>·</span>}
                      {property.area > 0 && <span>{property.area} m²</span>}
                    </div>
                    <p className="font-serif text-2xl text-gold">
                      {property.currency} {property.price.toLocaleString()}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}