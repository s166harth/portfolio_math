import { Link } from 'react-router-dom';

export function WorkInMath({ projects }) {
  if (!projects?.length) return null;

  return (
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
  );
}
