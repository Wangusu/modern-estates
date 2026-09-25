import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import api from '../api/axios';

export default function Contact() {
  const [searchParams] = useSearchParams();
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', text: '' });
  const [submitting, setSubmitting] = useState(false);

  // Pre-fill subject if property is passed via URL
  useEffect(() => {
    const property = searchParams.get('property');
    if (property) {
      setForm((f) => ({
        ...f,
        subject: `Enquiry: ${property}`,
        message: `Hello, I'm interested in "${property}". Please contact me with more details.`,
      }));
    }
  }, [searchParams]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus({ type: '', text: '' });

    try {
      await api.post('/messages', form);
      setStatus({ type: 'success', text: '✅ Message sent! We will contact you shortly.' });
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
    } catch (err) {
      setStatus({
        type: 'error',
        text: err.response?.data?.message || '❌ Something went wrong. Please try again.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Header */}
      <section className="bg-charcoal text-white py-20">
        <div className="container-custom text-center">
          <p className="text-xs tracking-widest uppercase text-gold mb-3">
            Get In Touch
          </p>
          <h1 className="font-serif text-5xl md:text-6xl tracking-widest">
            CONTACT
          </h1>
          <div className="divider-gold mt-6 mx-auto" />
          <p className="text-cream/60 max-w-2xl mx-auto mt-6">
            Ready to start your project? Send us a message and we'll get back to you within 24 hours.
          </p>
        </div>
      </section>

      {/* Contact info + form */}
      <section className="bg-cream section-padding">
        <div className="container-custom grid md:grid-cols-5 gap-10">
          {/* Info panel */}
          <div className="md:col-span-2 bg-charcoal text-cream p-10 rounded-lg">
            <h2 className="font-serif text-2xl mb-8 text-gold tracking-wide">
              CONTACT INFO
            </h2>

            <div className="space-y-8">
              <div className="flex gap-4">
                <svg className="w-6 h-6 text-gold flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <div>
                  <p className="text-xs tracking-widest uppercase text-gold/60 mb-1">Address</p>
                  <p>Darajani Souk,<br />Zanzibar, Tanzania</p>
                </div>
              </div>

              <div className="flex gap-4">
                <svg className="w-6 h-6 text-gold flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <div>
                  <p className="text-xs tracking-widest uppercase text-gold/60 mb-1">Phone</p>
                  <a href="tel:0622227879" className="hover:text-gold">062 222 7879</a>
                </div>
              </div>

              <div className="flex gap-4">
                <svg className="w-6 h-6 text-gold flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <div>
                  <p className="text-xs tracking-widest uppercase text-gold/60 mb-1">Email</p>
                  <a href="mailto:info@modernestates.co.tz" className="hover:text-gold break-all">
                    info@modernestates.co.tz
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-white/10">
              <p className="text-xs tracking-widest uppercase text-gold/60 mb-2">Working Hours</p>
              <p className="text-sm">Mon – Sat: 8:00 AM – 6:00 PM</p>
              <p className="text-sm text-cream/60">Flexible off-peak scheduling available</p>
            </div>
          </div>

          {/* Form */}
          <div className="md:col-span-3 bg-white p-10 rounded-lg shadow-sm">
            <h2 className="font-serif text-2xl text-charcoal mb-6 tracking-wide">
              SEND US A MESSAGE
            </h2>

            {status.text && (
              <div
                className={`mb-6 p-4 rounded ${
                  status.type === 'success'
                    ? 'bg-green-100 text-green-800'
                    : 'bg-red-100 text-red-800'
                }`}
              >
                {status.text}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm"
                  />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                <div>
                  <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                    Phone
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm"
                  />
                </div>
                <div>
                  <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs tracking-widest uppercase text-gray-500 block mb-2">
                  Message *
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows="6"
                  className="w-full border border-gray-300 px-4 py-3 text-sm focus:border-gold focus:outline-none rounded-sm resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full bg-gold hover:bg-gold-dark text-white py-4 text-sm font-medium tracking-widest uppercase transition-colors rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}