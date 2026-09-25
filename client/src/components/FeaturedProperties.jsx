import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function FeaturedProperties() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/properties?featured=true')
      .then((res) => setProperties(res.data.slice(0, 3)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-white py-20">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-xs tracking-widest uppercase text-gold mb-3">
            Available Now
          </p>
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal tracking-widest">
            FEATURED PROPERTIES
          </h2>
          <div className="divider-gold mt-4 mx-auto" />
        </div>

        {loading ? (
          <div className="text-center text-gray-400 py-12">Loading properties...</div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {properties.map((property) => (
              <Link
                key={property._id}
                to={`/properties/${property.slug || property._id}`}
                className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={property.images[0]}
                    alt={property.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 bg-gold text-white text-xs tracking-widest uppercase px-3 py-1.5">
                    {property.status}
                  </span>
                </div>

                {/* Body */}
                <div className="p-6 flex-1 flex flex-col">
                  <p className="text-xs text-gray-500 uppercase tracking-widest mb-2">
                    {property.type}
                  </p>
                  <h3 className="font-serif text-xl text-charcoal mb-3 group-hover:text-gold transition-colors">
                    {property.title}
                  </h3>

                  {/* Location */}
                  <div className="flex items-center gap-2 text-sm text-gray-500 mb-4">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {property.location}
                  </div>

                  {/* Details */}
                  <div className="flex items-center gap-4 text-xs text-gray-500 mb-4 pb-4 border-b border-gray-100">
                    {property.bedrooms > 0 && (
                      <span className="flex items-center gap-1">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        {property.bedrooms} Beds
                      </span>
                    )}
                    {property.bathrooms > 0 && (
                      <span className="flex items-center gap-1">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16M4 12v6a2 2 0 002 2h12a2 2 0 002-2v-6M4 12V8a2 2 0 012-2h2M16 6h2a2 2 0 012 2v4" />
                        </svg>
                        {property.bathrooms} Baths
                      </span>
                    )}
                    {property.area > 0 && (
                      <span className="flex items-center gap-1">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                        </svg>
                        {property.area} m²
                      </span>
                    )}
                  </div>

                  {/* Price */}
                  <div className="mt-auto flex items-center justify-between">
                    <p className="font-serif text-2xl text-gold">
                      {property.currency} {property.price.toLocaleString()}
                    </p>
                    <span className="text-xs tracking-widest uppercase text-charcoal group-hover:text-gold transition-colors">
                      View →
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        <div className="text-center mt-14">
          <Link
            to="/properties"
            className="inline-block border-2 border-charcoal hover:border-gold hover:text-gold text-charcoal px-8 py-3 text-sm font-medium tracking-wider uppercase transition-colors rounded-sm"
          >
            View All Properties
          </Link>
        </div>
      </div>
    </section>
  );
}