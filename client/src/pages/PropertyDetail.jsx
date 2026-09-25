import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';

export default function PropertyDetail() {
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    setLoading(true);
    api.get(`/properties/${id}`)
      .then((res) => setProperty(res.data))
      .catch((err) => setError(err.response?.data?.message || 'Property not found'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return <div className="container-custom section-padding text-center text-gray-400">Loading...</div>;
  }

  if (error || !property) {
    return (
      <div className="container-custom section-padding text-center">
        <h1 className="font-serif text-4xl text-charcoal mb-4">Property Not Found</h1>
        <p className="text-gray-500 mb-8">{error}</p>
        <Link to="/properties" className="text-gold hover:underline tracking-widest uppercase text-sm">
          ← Back to Properties
        </Link>
      </div>
    );
  }

  const images = property.images.length > 0 ? property.images : ['https://via.placeholder.com/1200x800?text=No+Image'];

  return (
    <>
      {/* Breadcrumb */}
      <section className="bg-white border-b border-gray-200 py-4">
        <div className="container-custom text-xs tracking-widest uppercase text-gray-500">
          <Link to="/" className="hover:text-gold">Home</Link>
          <span className="mx-2">/</span>
          <Link to="/properties" className="hover:text-gold">Properties</Link>
          <span className="mx-2">/</span>
          <span className="text-charcoal">{property.title}</span>
        </div>
      </section>

      {/* Gallery + Summary */}
      <section className="bg-cream py-12">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-10">
            {/* Gallery */}
            <div>
              <div className="rounded-lg overflow-hidden shadow-xl mb-4 aspect-[4/3]">
                <img
                  src={images[activeImage]}
                  alt={property.title}
                  className="w-full h-full object-cover"
                />
              </div>
              {images.length > 1 && (
                <div className="grid grid-cols-4 gap-3">
                  {images.map((img, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveImage(i)}
                      className={`rounded overflow-hidden aspect-square border-2 transition-colors ${
                        activeImage === i ? 'border-gold' : 'border-transparent'
                      }`}
                    >
                      <img src={img} alt="" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Summary */}
            <div>
              <span className="inline-block bg-gold text-white text-xs tracking-widest uppercase px-3 py-1.5 mb-4">
                {property.status}
              </span>
              <h1 className="font-serif text-4xl md:text-5xl text-charcoal mb-4">
                {property.title}
              </h1>
              <div className="flex items-center gap-2 text-gray-500 mb-6">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {property.location}
              </div>

              <div className="divider-gold mb-6" />

              <p className="font-serif text-4xl text-gold mb-6">
                {property.currency} {property.price.toLocaleString()}
                {property.status === 'For Rent' && (
                  <span className="text-base text-gray-500 font-sans"> / month</span>
                )}
              </p>

              <p className="text-gray-600 leading-relaxed mb-8">{property.description}</p>

              {/* Quick specs */}
              <div className="grid grid-cols-3 gap-4 mb-8 pb-8 border-b border-gray-200">
                {property.bedrooms > 0 && (
                  <div className="text-center">
                    <p className="font-serif text-3xl text-charcoal">{property.bedrooms}</p>
                    <p className="text-xs tracking-widest uppercase text-gray-500 mt-1">Bedrooms</p>
                  </div>
                )}
                {property.bathrooms > 0 && (
                  <div className="text-center">
                    <p className="font-serif text-3xl text-charcoal">{property.bathrooms}</p>
                    <p className="text-xs tracking-widest uppercase text-gray-500 mt-1">Bathrooms</p>
                  </div>
                )}
                {property.area > 0 && (
                  <div className="text-center">
                    <p className="font-serif text-3xl text-charcoal">{property.area}</p>
                    <p className="text-xs tracking-widest uppercase text-gray-500 mt-1">m²</p>
                  </div>
                )}
              </div>

              {/* CTA */}
              <div className="flex flex-wrap gap-4">
                <Link
                  to={`/contact?property=${property.title}`}
                  className="flex-1 min-w-[200px] text-center bg-gold hover:bg-gold-dark text-white px-8 py-3.5 text-sm font-medium tracking-wider uppercase transition-colors rounded-sm"
                >
                  Enquire Now
                </Link>
                <a
                  href="tel:0622227879"
                  className="flex-1 min-w-[200px] text-center border-2 border-charcoal hover:border-gold hover:text-gold text-charcoal px-8 py-3.5 text-sm font-medium tracking-wider uppercase transition-colors rounded-sm"
                >
                  Call 062 222 7879
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      {property.features.length > 0 && (
        <section className="bg-white section-padding">
          <div className="container-custom">
            <h2 className="font-serif text-3xl text-charcoal mb-8 text-center tracking-wide">
              FEATURES & AMENITIES
            </h2>
            <div className="divider-gold mx-auto mb-10" />
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {property.features.map((feature) => (
                <div key={feature} className="flex items-center gap-3 bg-cream p-4 rounded">
                  <svg className="w-5 h-5 text-gold flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-charcoal text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}