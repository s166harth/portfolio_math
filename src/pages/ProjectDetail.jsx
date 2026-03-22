import { useParams, Link, useNavigate } from 'react-router-dom';
import { useData } from '../hooks/useData';

export function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { loading, error, data } = useData();
  
  const project = data?.workInMath?.find((p) => p.id === parseInt(id));

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-accent">Project not found.</p>
        <Link to="/math" className="ml-4 text-primary">Back to Math</Link>
      </div>
    );
  }

  return (
    <article className="pt-32 pb-16 md:pt-40 md:pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => navigate(-1)}
          className="mb-8 text-sm text-foreground/60 hover:text-foreground transition-colors duration-300 flex items-center gap-2"
        >
          <span>←</span> Back
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          <div className="space-y-6">
            <img
              src={project.images[0]}
              alt={project.title}
              className="w-full rounded-3xl shadow-large"
            />
            {project.images.length > 1 && (
              <div className="grid grid-cols-3 gap-4">
                {project.images.slice(1).map((img, idx) => (
                  <img
                    key={idx}
                    src={img}
                    alt={`${project.title} ${idx + 2}`}
                    className="w-full aspect-square object-cover rounded-2xl"
                  />
                ))}
              </div>
            )}
          </div>

          <div>
            <h1 className="text-4xl md:text-5xl font-heading font-semibold mb-6">
              {project.title}
            </h1>
            <div className="prose prose-lg max-w-none text-foreground/80 leading-relaxed">
              <p>{project.content || project.description}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
