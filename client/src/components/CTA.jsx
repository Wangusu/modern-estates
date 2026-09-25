import { Link } from 'react-router-dom';

export default function CTA() {
  return (
    <section className="bg-charcoal text-white py-16 relative overflow-hidden">
      {/* Decorative side accents */}
      <div className="absolute top-0 left-0 w-40 h-full bg-gold/5" />
      <div className="absolute top-0 right-0 w-40 h-full bg-gold/5" />

      <div className="container-custom relative z-10 text-center">
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl tracking-wide mb-6">
          LET'S BUILD SOMETHING GREAT TOGETHER
        </h2>

        <div className="divider-gold mx-auto mb-10" />

        <div className="flex flex-col md:flex-row justify-center items-center gap-6 md:gap-12 mb-10 text-sm">
          <a href="tel:0622227879" className="flex items-center gap-3 hover:text-gold transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span className="tracking-widest">062 222 7879</span>
          </a>

          <a href="mailto:info@modernestates.co.tz" className="flex items-center gap-3 hover:text-gold transition-colors">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span className="tracking-widest">info@modernestates.co.tz</span>
          </a>

          <div className="flex items-center gap-3">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="tracking-widest">Darajani Souk, Zanzibar</span>
          </div>
        </div>

        <Link
          to="/contact"
          className="inline-block bg-gold hover:bg-gold-dark text-white px-10 py-4 text-sm font-medium tracking-widest uppercase transition-colors rounded-sm"
        >
          Start Your Project
        </Link>
      </div>
    </section>
  );
}