import { NavLink } from 'react-router-dom';

export function Header() {
  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/math', label: 'Math' },
    { to: '/books', label: 'Books' },
    { to: '/conversations', label: 'Conversation' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <NavLink 
          to="/" 
          className="text-2xl font-heading font-semibold italic hover:text-primary transition-colors duration-300"
        >
          Neha
        </NavLink>
        <nav className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-sm uppercase tracking-widest transition-colors duration-300 ${
                  isActive ? 'text-foreground' : 'text-foreground/70 hover:text-foreground'
                }`
              }
              end={item.to === '/'}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <button className="md:hidden p-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  );
}
