import { Link } from 'react-router-dom';

export default function About() {
  return (
    <>
      {/* Header */}
      <section className="bg-charcoal text-white py-20">
        <div className="container-custom text-center">
          <p className="text-xs tracking-widest uppercase text-gold mb-3">
            Who We Are
          </p>
          <h1 className="font-serif text-5xl md:text-6xl tracking-widest">
            ABOUT US
          </h1>
          <div className="divider-gold mt-6 mx-auto" />
        </div>
      </section>

      {/* Story */}
      <section className="bg-cream section-padding">
        <div className="container-custom grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-serif text-4xl text-charcoal mb-6">
              From Vision to Reality
            </h2>
            <div className="divider-gold mb-6" />
            <p className="text-gray-700 leading-relaxed mb-4">
              Modern Estates Consultancy is a Zanzibar-based company delivering
              high-quality construction, renovation, development, interior design,
              and property management services.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              We combine creative design with professional execution to deliver
              beautiful, functional spaces that inspire and stand the test of time.
            </p>
            <p className="text-gray-600 leading-relaxed">
              From private villas and boutique hotels to commercial developments,
              our team has built a strong reputation for reliability, quality, and
              attention to detail — on every project, every time.
            </p>
          </div>
          <div className="rounded-lg overflow-hidden shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200"
              alt="Modern architecture"
              className="w-full h-[500px] object-cover"
            />
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-white section-padding">
        <div className="container-custom">
          <h2 className="font-serif text-4xl text-charcoal text-center mb-4 tracking-wide">
            OUR VALUES
          </h2>
          <div className="divider-gold mx-auto mb-12" />

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Quality',
                text: 'We use quality materials and proven processes to deliver lasting results.',
              },
              {
                title: 'Reliability',
                text: 'Efficient planning and execution — on time, on budget, every time.',
              },
              {
                title: 'Local Expertise',
                text: 'Zanzibar-based with strong local knowledge and a trusted network.',
              },
            ].map((v) => (
              <div
                key={v.title}
                className="text-center p-8 border-t-4 border-gold bg-cream rounded-sm"
              >
                <h3 className="font-serif text-2xl text-charcoal mb-3">
                  {v.title}
                </h3>
                <p className="text-sm text-gray-600">{v.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us recap */}
      <section className="bg-charcoal text-white py-16">
        <div className="container-custom text-center">
          <h2 className="font-serif text-3xl mb-6 tracking-widest text-gold">
            WHY CHOOSE MODERN ESTATES
          </h2>
          <p className="text-cream/70 max-w-2xl mx-auto leading-relaxed">
            Design-to-execution solutions. Realistic 3D visualization. Strong local
            experience. Cost-effective material sourcing. Flexible working hours.
            Reliable delivery with attention to detail.
          </p>
          <Link
            to="/contact"
            className="inline-block mt-8 bg-gold hover:bg-gold-dark text-white px-10 py-3.5 text-sm font-medium tracking-widest uppercase rounded-sm transition-colors"
          >
            Work With Us
          </Link>
        </div>
      </section>
    </>
  );
}