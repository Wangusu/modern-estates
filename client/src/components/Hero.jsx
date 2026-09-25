import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <section className="relative bg-cream overflow-hidden">
      {/* Decorative palm frond - top left */}
      <div className="absolute top-0 left-0 w-64 h-64 opacity-10 pointer-events-none">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 180 Q30 100 80 60 Q60 110 70 160 Q50 120 30 140 Q40 100 20 180 Z" fill="#3A3A3A" />
        </svg>
      </div>

      <div className="container-custom grid lg:grid-cols-2 gap-12 items-center min-h-[85vh] py-16">
        {/* Left content */}
        <div className="relative z-10">
          {/* Tagline */}
          <p className="text-xs tracking-widest uppercase text-gold mb-4">
            We Design. We Build. We Manage.
          </p>

          {/* Main headline */}
          <h1 className="font-serif text-5xl md:text-6xl lg:text-7xl leading-none text-charcoal">
            FROM VISION
            <br />
            <span className="text-gold">TO REALITY</span>
          </h1>

          {/* Gold divider */}
          <div className="divider-gold my-8" />

          {/* Body text */}
          <p className="text-gray-700 max-w-lg leading-relaxed mb-6">
            Modern Estates Consultancy is a Zanzibar-based company delivering
            high-quality construction, renovation, development, interior design,
            and property management solutions.
          </p>
          <p className="text-gray-600 max-w-lg leading-relaxed mb-8 text-sm">
            We combine creative design with professional execution to deliver
            beautiful, functional spaces that inspire and stand the test of time.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4">
            <Link
              to="/properties"
              className="bg-gold hover:bg-gold-dark text-white px-8 py-3.5 text-sm font-medium tracking-wider uppercase transition-colors rounded-sm"
            >
              View Properties
            </Link>
            <Link
              to="/contact"
              className="border-2 border-charcoal hover:border-gold hover:text-gold text-charcoal px-8 py-3.5 text-sm font-medium tracking-wider uppercase transition-colors rounded-sm"
            >
              Book a Consultation
            </Link>
          </div>

          {/* Small trust line */}
          <p className="mt-10 text-xs tracking-widest uppercase text-gray-500">
            Construction · Development · Interior Design · Property Management
          </p>
        </div>

        {/* Right image */}
        <div className="relative">
          <div className="relative rounded-lg overflow-hidden shadow-2xl aspect-[4/5]">
            <img
              src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200"
              alt="Luxury villa in Zanzibar"
              className="w-full h-full object-cover"
            />
            {/* Gold accent bar */}
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-gold" />
          </div>

          {/* Floating stat card */}
          <div className="absolute -bottom-6 -left-6 bg-white shadow-xl p-6 rounded-lg max-w-[200px] hidden md:block">
            <p className="font-serif text-3xl text-gold">300+</p>
            <p className="text-xs tracking-widest uppercase text-charcoal mt-1">
              Apartments Managed
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}