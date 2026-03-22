import { Link } from 'react-router-dom';
import { useData } from '../hooks/useData';

export function MathPage() {
  const { loading, error, data } = useData();
  const projects = data?.workInMath || [];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-accent">Error loading content.</p>
      </div>
    );
  }

  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <h1 className="text-4xl md:text-6xl font-heading font-semibold mb-4">
            Work in <span className="italic">Math</span>
          </h1>
          <p className="text-lg text-foreground/70 max-w-2xl">
            Exploring the beauty of mathematical structures through research and visualization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <Link
              key={project.id}
              to={`/math/${project.id}`}
              className={`group ${index % 2 === 1 ? 'md:translate-y-12' : ''}`}
            >
              <article className="bg-card rounded-3xl overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-large border border-border/50">
                <div className="overflow-hidden">
                  <img
                    src={project.images[0]}
                    alt={project.title}
                    className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-heading font-semibold mb-2 group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-foreground/70 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
