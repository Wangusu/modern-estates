import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function RenderVsExecution() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/projects?featured=true')
      .then((res) => setProjects(res.data.slice(0, 2)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="bg-white py-20">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="font-serif text-4xl md:text-5xl text-charcoal tracking-wide">
            3D DESIGN TO EXECUTION
          </h2>
          <p className="text-xs tracking-widest uppercase text-gold mt-4">
            We Show It Before We Build It
          </p>
        </div>

        {loading ? (
          <div className="text-center text-gray-400 py-12">Loading projects...</div>
        ) : (
          <div className="space-y-16">
            {projects.map((project, i) => (
              <div key={project._id}>
                {/* Two-column comparison */}
                <div className="grid md:grid-cols-2 gap-6 items-stretch">
                  {/* Render side */}
                  <div className="relative rounded-lg overflow-hidden group">
                    <img
                      src={project.renderImage}
                      alt={`${project.title} — 3D render`}
                      className="w-full h-80 md:h-96 object-cover"
                    />
                    <span className="absolute top-4 left-4 bg-charcoal/90 text-white text-xs tracking-widest uppercase px-3 py-1.5">
                      3D Render
                    </span>
                  </div>

                  {/* Arrow between */}
                  <div className="hidden md:flex items-center justify-center absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-10 pointer-events-none">
                    <div className="bg-charcoal text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg">
                      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                      </svg>
                    </div>
                  </div>

                  {/* Execution side */}
                  <div className="relative rounded-lg overflow-hidden group">
                    <img
                      src={project.executionImage}
                      alt={`${project.title} — execution`}
                      className="w-full h-80 md:h-96 object-cover"
                    />
                    <span className="absolute top-4 left-4 bg-gold text-white text-xs tracking-widest uppercase px-3 py-1.5">
                      Execution
                    </span>
                  </div>
                </div>

                {/* Caption */}
                <div className="mt-6 text-center max-w-2xl mx-auto">
                  <h3 className="font-serif text-2xl text-charcoal mb-2">{project.title}</h3>
                  <p className="text-sm text-gray-500 uppercase tracking-widest mb-3">
                    {project.location} · {project.category}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed">{project.description}</p>
                </div>

                {/* Divider between projects */}
                {i < projects.length - 1 && (
                  <div className="border-t border-gray-200 mt-16" />
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}