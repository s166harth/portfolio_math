import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <nav className="flex justify-center gap-6 mb-6">
          <Link to="/math" className="text-sm text-foreground/60 hover:text-foreground transition-colors duration-300">
            Math
          </Link>
          <Link to="/books" className="text-sm text-foreground/60 hover:text-foreground transition-colors duration-300">
            Books
          </Link>
          <Link to="/conversations" className="text-sm text-foreground/60 hover:text-foreground transition-colors duration-300">
            Conversation
          </Link>
        </nav>
        <p className="text-sm text-foreground/60">
          A collection of mathematical wanderings, literary reflections, and thoughtful conversations.
        </p>
      </div>
    </footer>
  );
}
