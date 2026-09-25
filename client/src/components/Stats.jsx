const STATS = [
  {
    number: '300+',
    label: 'Apartments',
    sublabel: 'Managed Rentals & Maintenance',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
  },
  {
    number: '25+',
    label: 'Commercial Projects',
    sublabel: 'Construction & Shop Development',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
      </svg>
    ),
  },
  {
    number: '60+',
    label: 'Renovation Projects',
    sublabel: 'Interior, Finishing & Maintenance',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.196-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
      </svg>
    ),
  },
];

export default function Stats() {
  return (
    <section className="bg-charcoal text-white py-16 border-t border-gold/20">
      <div className="container-custom">
        <h3 className="font-serif text-2xl tracking-widest text-center mb-12 text-gold">
          OUR EXPERIENCE
        </h3>
        <div className="grid md:grid-cols-3 gap-10">
          {STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-gold flex items-center justify-center text-gold">
                <div className="w-8 h-8">{stat.icon}</div>
              </div>
              <p className="font-serif text-5xl text-gold mb-2">{stat.number}</p>
              <p className="font-medium uppercase tracking-widest text-sm mb-1">{stat.label}</p>
              <p className="text-xs text-cream/50">{stat.sublabel}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}