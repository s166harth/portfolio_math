import { Link } from 'react-router-dom';
import { useData } from '../hooks/useData';

function Hero() {
  return (
    <section className="pt-32 pb-16 md:pt-48 md:pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-semibold mb-8 leading-tight">
            Exploring the beauty of{' '}
            <span className="italic text-primary">mathematics</span>
            {' '}and beyond
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl leading-relaxed">
            A personal collection of mathematical explorations, book reflections, 
            and thoughtful conversations. Welcome to my corner of curiosity.
          </p>
        </div>
      </div>
    </section>
  );
}

function PreviewCard({ title, description, linkTo, previewItems }) {
  return (
    <Link
      to={linkTo}
      className="block bg-card rounded-3xl p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-large border border-border/50 group"
    >
      <h2 className="text-2xl md:text-3xl font-heading font-semibold mb-4 group-hover:text-primary transition-colors duration-300">
        {title}
      </h2>
      <p className="text-foreground/70 mb-6">{description}</p>
      <div className="space-y-2">
        {previewItems.slice(0, 3).map((item) => (
          <p key={item.id} className="text-sm text-foreground/60 truncate">
            {item.title}
          </p>
        ))}
      </div>
      <p className="mt-6 text-sm text-primary uppercase tracking-wider">
        View all →
      </p>
    </Link>
  );
}

export function Home() {
  const { loading, error, data } = useData();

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
        <p className="text-accent">Error loading content. Please try again.</p>
      </div>
    );
  }

  return (
    <>
      <Hero />
      <section className="py-16 md:py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            <PreviewCard
              title="Work in Math"
              description="Exploring the beauty of mathematical structures through research and visualization."
              linkTo="/math"
              previewItems={data?.workInMath || []}
            />
            <PreviewCard
              title="Books I've Read"
              description="Reflections on mathematics, philosophy, and the art of thinking."
              linkTo="/books"
              previewItems={data?.books || []}
            />
            <PreviewCard
              title="Conversation"
              description="Random musings, thoughts, and explorations on mathematics and beyond."
              linkTo="/conversations"
              previewItems={data?.conversations || []}
            />
          </div>
        </div>
      </section>
    </>
  );
}
