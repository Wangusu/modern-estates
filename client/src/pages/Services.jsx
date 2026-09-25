import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

export default function Services() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/services')
      .then((res) => setServices(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      {/* Page header */}
      <section className="bg-charcoal text-white py-20">
        <div className="container-custom text-center">
          <p className="text-xs tracking-widest uppercase text-gold mb-3">
            What We Offer
          </p>
          <h1 className="font-serif text-5xl md:text-6xl tracking-widest">
            OUR SERVICES
          </h1>
          <div className="divider-gold mt-6 mx-auto" />
          <p className="text-cream/60 max-w-2xl mx-auto mt-6">
            From 3D visualization to full-scale construction and property management —
            everything you need under one roof in Zanzibar.
          </p>
        </div>
      </section>

      {/* Services list */}
      <section className="bg-cream section-padding">
        <div className="container-custom">
          {loading ? (
            <div className="text-center text-gray-400 py-12">Loading...</div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, i) => (
                <div
                  key={service._id}
                  className="bg-white p-8 rounded-lg shadow-sm hover:shadow-xl transition-shadow border-t-4 border-gold"
                >
                  <p className="font-serif text-4xl text-gold/30 mb-4">
                    {String(i + 1).padStart(2, '0')}
                  </p>
                  <h2 className="font-serif text-2xl text-charcoal mb-4">
                    {service.title}
                  </h2>
                  <div className="divider-gold mb-4" />
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Hospitality solutions strip */}
      <section className="bg-white section-padding">
        <div className="container-custom grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs tracking-widest uppercase text-gold mb-3">
              Specialized Solutions
            </p>
            <h2 className="font-serif text-4xl text-charcoal mb-6 tracking-wide">
              HOSPITALITY SOLUTIONS
            </h2>
            <p className="text-sm tracking-widest uppercase text-gray-500 mb-6">
              Low Season Focus
            </p>
            <ul className="space-y-4">
              {[
                'Room refurbishments and upgrades',
                'Bathroom upgrades and fixture replacements',
                'Preventive maintenance programs',
                'Outdoor works (decking, pergolas, repairs)',
                'Fast-track execution with minimal guest disruption',
              ].map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <svg className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-gray-700">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-lg overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1582719508461-905c673771fd?w=1200"
              alt="Hospitality solutions"
              className="w-full h-96 object-cover"
            />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-charcoal text-white py-16 text-center">
        <div className="container-custom">
          <h3 className="font-serif text-3xl mb-6 tracking-wide">
            Need a custom solution?
          </h3>
          <Link
            to="/contact"
            className="inline-block bg-gold hover:bg-gold-dark text-white px-10 py-4 text-sm font-medium tracking-widest uppercase transition-colors rounded-sm"
          >
            Talk To Us
          </Link>
        </div>
      </section>
    </>
  );
}