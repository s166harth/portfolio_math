import { useState } from 'react';
import { Link } from 'react-router-dom';

export function Books({ books }) {
  const [selectedBook, setSelectedBook] = useState(null);

  if (!books?.length) return null;

  return (
    <section id="books" className="py-24 md:py-32 bg-card/50 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-16">
          <h2 className="text-4xl md:text-6xl font-heading font-semibold mb-4">
            Books I've <span className="italic">Read</span>
          </h2>
          <p className="text-lg text-foreground/70 max-w-2xl">
            Reflections on mathematics, philosophy, and the art of thinking.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {books.map((book, index) => (
            <article
              key={book.id}
              className={`bg-background rounded-3xl p-6 transition-all duration-500 hover:-translate-y-2 hover:shadow-large border border-border/50 group ${index % 2 === 1 ? 'md:translate-y-8' : ''}`}
            >
              <div className="mb-6 overflow-hidden rounded-2xl cursor-pointer" onClick={() => setSelectedBook(book)}>
                <img
                  src={book.illustration}
                  alt={book.title}
                  className="w-full aspect-[3/4] object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <h3 className="text-xl font-heading font-semibold mb-1 group-hover:text-primary transition-colors duration-300">
                {book.title}
              </h3>
              <p className="text-sm text-primary italic mb-4">{book.author}</p>
              <p className="text-foreground/70 text-sm leading-relaxed line-clamp-3">
                {book.description}
              </p>
              <button
                onClick={() => setSelectedBook(book)}
                className="mt-4 text-sm text-primary hover:text-accent transition-colors duration-300"
              >
                Read more →
              </button>
            </article>
          ))}
        </div>
      </div>

      {selectedBook && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-foreground/20 backdrop-blur-sm"
          onClick={() => setSelectedBook(null)}
        >
          <div 
            className="bg-background rounded-3xl p-8 max-w-lg w-full shadow-xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={selectedBook.illustration}
              alt={selectedBook.title}
              className="w-full aspect-[3/4] object-cover rounded-2xl mb-6"
            />
            <h3 className="text-2xl font-heading font-semibold mb-2">
              {selectedBook.title}
            </h3>
            <p className="text-primary italic mb-4">{selectedBook.author}</p>
            <p className="text-foreground/70 leading-relaxed">
              {selectedBook.description}
            </p>
            <div className="mt-6 flex gap-4">
              <button
                onClick={() => setSelectedBook(null)}
                className="px-6 py-3 rounded-full border border-border text-foreground text-sm uppercase tracking-widest hover:border-foreground transition-colors duration-300"
              >
                Close
              </button>
              <Link
                to={`/books/${selectedBook.id}`}
                className="px-6 py-3 rounded-full bg-foreground text-background text-sm uppercase tracking-widest hover:bg-foreground/90 transition-colors duration-300"
              >
                Read full post
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
