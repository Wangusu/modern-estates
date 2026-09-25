import { useEffect, useState } from 'react';
import api from '../api/axios';

export default function Projects() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/projects')
      .then((res) => setProjects(res.data))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <section className="bg-charcoal text-white py-20">
        <div className="container-custom text-center">
          <p className="text-xs tracking-widest uppercase text-gold mb-3">
            Our Portfolio
          </p>
          <h1 className="font-serif text-5xl md:text-6xl tracking-widest">
            PROJECTS
          </h1>
          <div className="divider-gold mt-6 mx-auto" />
          <p className="text-cream/60 max-w-2xl mx-auto mt-6">
            See how we bring every 3D concept to life — before and after.
          </p>
        </div>
      </section>

      <section className="bg-cream section-padding">
        <div className="container-custom">
          {loading ? (
            <div className="text-center text-gray-400 py-12">Loading projects...</div>
          ) : projects.length === 0 ? (
            <p className="text-center text-gray-500 py-12">No projects yet.</p>
          ) : (
            <div className="space-y-20">
              {projects.map((project) => (
                <div key={project._id} className="bg-white rounded-lg overflow-hidden shadow-lg">
                  <div className="grid md:grid-cols-2">
                    <div className="relative">
                      <span className="absolute top-4 left-4 z-10 bg-charcoal/90 text-white text-xs tracking-widest uppercase px-3 py-1.5">
                        3D Render
                      </span>
                      <img
                        src={project.renderImage}
                        alt="3D render"
                        className="w-full h-80 md:h-[450px] object-cover"
                      />
                    </div>
                    <div className="relative">
                      <span className="absolute top-4 left-4 z-10 bg-gold text-white text-xs tracking-widest uppercase px-3 py-1.5">
                        Execution
                      </span>
                      <img
                        src={project.executionImage}
                        alt="Execution"
                        className="w-full h-80 md:h-[450px] object-cover"
                      />
                    </div>
                  </div>
                  <div className="p-8">
                    <div className="flex flex-wrap items-center gap-4 mb-3 text-xs tracking-widest uppercase text-gray-500">
                      <span className="text-gold">{project.category}</span>
                      {project.location && (
                        <>
                          <span>·</span>
                          <span>{project.location}</span>
                        </>
                      )}
                    </div>
                    <h2 className="font-serif text-3xl text-charcoal mb-4">
                      {project.title}
                    </h2>
                    <p className="text-gray-600 leading-relaxed max-w-3xl">
                      {project.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}