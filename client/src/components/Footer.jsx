import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="bg-charcoal-dark text-cream">
      {/* Main footer */}
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-5 text-sm text-cream/70 leading-relaxed">
              A Zanzibar-based consultancy delivering high-quality construction,
              renovation, development, interior design, and property management.
            </p>
            <p className="mt-5 text-xs tracking-widest uppercase text-gold font-medium">
              We Design. We Build. We Manage.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-serif text-lg mb-5 text-white">Services</h4>
            <ul className="space-y-3 text-sm text-cream/70">
              <li><Link to="/services" className="hover:text-gold transition-colors">3D Design & Visualization</Link></li>
              <li><Link to="/services" className="hover:text-gold transition-colors">Design & Build</Link></li>
              <li><Link to="/services" className="hover:text-gold transition-colors">Interior Design</Link></li>
              <li><Link to="/services" className="hover:text-gold transition-colors">Property Management</Link></li>
              <li><Link to="/services" className="hover:text-gold transition-colors">Renovations</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg mb-5 text-white">Company</h4>
            <ul className="space-y-3 text-sm text-cream/70">
              <li><Link to="/about" className="hover:text-gold transition-colors">About Us</Link></li>
              <li><Link to="/properties" className="hover:text-gold transition-colors">Available Properties</Link></li>
              <li><Link to="/projects" className="hover:text-gold transition-colors">Our Projects</Link></li>
              <li><Link to="/contact" className="hover:text-gold transition-colors">Contact</Link></li>
              <li><Link to="/admin/login" className="hover:text-gold transition-colors text-cream/40">Admin</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg mb-5 text-white">Get In Touch</h4>
            <ul className="space-y-4 text-sm text-cream/70">
              <li className="flex items-start gap-3">
                <svg className="w-5 h-5 text-gold flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>Darajani Souk,<br />Zanzibar, Tanzania</span>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-gold flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                </svg>
                <a href="tel:0622227879" className="hover:text-gold transition-colors">062 222 7879</a>
              </li>
              <li className="flex items-center gap-3">
                <svg className="w-5 h-5 text-gold flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <a href="mailto:info@modernestates.co.tz" className="hover:text-gold transition-colors break-all">info@modernestates.co.tz</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-6 flex flex-col md:flex-row justify-between items-center gap-3 text-xs text-cream/50">
          <p>© {new Date().getFullYear()} Modern Estates Consultancy. All rights reserved.</p>
          <p className="tracking-widest uppercase text-gold/60">From Vision to Reality</p>
        </div>
      </div>
    </footer>
  );
}