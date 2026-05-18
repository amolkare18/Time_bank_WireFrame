import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'About', href: '/#about' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Engage', href: '/#engage' },
  { label: 'Events', href: '/#events' },
  { label: 'Programs', href: '/#programs' },
  { label: 'Contact', href: '/#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { userRole, logout } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    if (href.startsWith('/#')) {
      const id = href.slice(2);
      if (!isHome) {
        navigate('/');
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-100' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600 flex items-center justify-center shadow-md group-hover:shadow-indigo-300 transition-all">
              <span className="text-white font-bold text-sm">TB</span>
            </div>
            <span className={`font-bold text-lg transition-colors ${scrolled ? 'text-slate-800' : 'text-white'}`}>
              Time Bank
            </span>
          </Link>

          {/* Desktop nav links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(link => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover:bg-white/10 ${
                  scrolled ? 'text-slate-600 hover:text-indigo-600 hover:bg-indigo-50' : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            {userRole ? (
              <div className="flex items-center gap-3">
                <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                  userRole === 'alumni'
                    ? 'bg-violet-100 text-violet-700'
                    : 'bg-sky-100 text-sky-700'
                }`}>
                  {userRole === 'alumni' ? '🎓 Alumni' : '📋 Requestor'}
                </span>
                <Link
                  to={userRole === 'alumni' ? '/alumni/dashboard' : '/requestor/dashboard'}
                  className={`text-sm font-medium px-4 py-2 rounded-lg transition-all ${
                    scrolled
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700'
                      : 'bg-white/20 text-white hover:bg-white/30'
                  }`}
                >
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className={`text-sm font-medium transition-colors ${
                    scrolled ? 'text-slate-500 hover:text-red-500' : 'text-white/70 hover:text-white'
                  }`}
                >
                  Logout
                </button>
              </div>
            ) : (
              <>
                <Link
                  to="/alumni/profile"
                  className={`text-sm font-semibold px-4 py-2 rounded-xl transition-all ${
                    scrolled
                      ? 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-md hover:shadow-indigo-200'
                      : 'bg-white text-indigo-700 hover:bg-indigo-50'
                  }`}
                >
                  Alumni Login
                </Link>
                <Link
                  to="/requestor/profile"
                  className={`text-sm font-semibold px-4 py-2 rounded-xl border-2 transition-all ${
                    scrolled
                      ? 'border-indigo-600 text-indigo-600 hover:bg-indigo-50'
                      : 'border-white text-white hover:bg-white/10'
                  }`}
                >
                  Requestor Login
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-slate-700' : 'text-white'}`}
          >
            <div className="w-5 h-0.5 bg-current mb-1 transition-all" style={{ transform: mobileOpen ? 'rotate(45deg) translate(4px, 4px)' : '' }} />
            <div className="w-5 h-0.5 bg-current mb-1" style={{ opacity: mobileOpen ? 0 : 1 }} />
            <div className="w-5 h-0.5 bg-current transition-all" style={{ transform: mobileOpen ? 'rotate(-45deg) translate(4px, -4px)' : '' }} />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-xl">
          <div className="px-4 py-4 space-y-1">
            {navLinks.map(link => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="block w-full text-left px-4 py-2.5 rounded-lg text-slate-700 hover:bg-indigo-50 hover:text-indigo-600 font-medium transition-all"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-3 border-t border-slate-100 space-y-2">
              {userRole ? (
                <>
                  <Link to={userRole === 'alumni' ? '/alumni/dashboard' : '/requestor/dashboard'}
                    className="block text-center bg-indigo-600 text-white px-4 py-2.5 rounded-xl font-semibold"
                    onClick={() => setMobileOpen(false)}>
                    Dashboard
                  </Link>
                  <button onClick={() => { logout(); setMobileOpen(false); }}
                    className="block w-full text-center text-red-500 px-4 py-2 font-medium">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/alumni/profile" onClick={() => setMobileOpen(false)}
                    className="block text-center bg-indigo-600 text-white px-4 py-2.5 rounded-xl font-semibold">
                    Alumni Login
                  </Link>
                  <Link to="/requestor/profile" onClick={() => setMobileOpen(false)}
                    className="block text-center border-2 border-indigo-600 text-indigo-600 px-4 py-2.5 rounded-xl font-semibold">
                    Requestor Login
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
