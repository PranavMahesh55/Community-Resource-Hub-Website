import { Link, useLocation } from 'react-router';
import { Menu, X, TreeDeciduous } from 'lucide-react';
import { useEffect, useState } from 'react';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'Resources', href: '/resources' },
    { name: 'Events', href: '/events' },
    { name: 'Find Help', href: '/guide' },
    { name: 'Submit Resource', href: '/submit' },
  ];

  const isActive = (href: string) => {
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(href);
  };

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <header className="sticky top-0 z-50 border-t-[3px] border-[#2f2930] bg-[#f2efe9] border-b border-[#d7d2c8]">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-18 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5 leading-none text-[#201d1b] min-w-[190px]">
            <TreeDeciduous className="w-6 h-6" />
            <span className="text-xs tracking-[0.7em] font-semibold">HAVEN</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`text-[1.15rem] leading-none transition-colors ${
                  isActive(item.href)
                    ? 'text-[#1f1d1b]'
                    : 'text-[#3a3531] hover:text-[#171412]'
                }`}
                style={{ fontFamily: 'Georgia, Times New Roman, serif', fontStyle: 'italic' }}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <button
            className="md:hidden p-2 rounded-md text-[#3a3531] hover:text-[#171412]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-[#d7d2c8] pt-3">
            {navigation.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={`block px-2 py-2 rounded-md text-base transition-colors ${
                  isActive(item.href)
                    ? 'text-[#1f1d1b] bg-[#e9e3d9]'
                    : 'text-[#3a3531] hover:text-[#171412] hover:bg-[#ece7de]'
                }`}
                style={{ fontFamily: 'Georgia, Times New Roman, serif', fontStyle: 'italic' }}
              >
                {item.name}
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
}
