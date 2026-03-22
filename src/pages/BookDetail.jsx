import { useParams, Link, useNavigate } from 'react-router-dom';
import { useData } from '../hooks/useData';

export function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { loading, error, data } = useData();
  
  const book = data?.books?.find((b) => b.id === parseInt(id));

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (error || !book) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-accent">Book not found.</p>
        <Link to="/books" className="ml-4 text-primary">Back to Books</Link>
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
          <div className="lg:sticky lg:top-32">
            <img
              src={book.illustration}
              alt={book.title}
              className="w-full max-w-md mx-auto rounded-3xl shadow-large"
            />
          </div>

          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-heading font-semibold mb-4">
              {book.title}
            </h1>
            <p className="text-xl text-primary italic mb-8">{book.author}</p>
            <div className="prose prose-lg max-w-none text-foreground/80 leading-relaxed space-y-6">
              <p>{book.content || book.review}</p>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
