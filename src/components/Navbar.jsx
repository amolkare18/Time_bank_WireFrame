import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const navLinks = [
  { label: 'Home', href: '/#home' },
  { label: 'How It Works', href: '/#how-it-works' },
  { label: 'Engage', href: '/#engage' },
  { label: 'Upcoming Events', href: '/#events' },
  { label: 'Past Programs', href: '/#programs' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Contact', href: '/#contact' },
];

const aboutLinks = [
  { label: 'Concept and Origin', href: '/#concept-origin' },
  { label: 'Vision', href: '/#vision' },
  { label: 'Mission', href: '/#mission' },
  { label: 'Management', href: '/#management' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const { userRole, logout } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href) => {
    setMobileOpen(false);
    setMobileAboutOpen(false);

    if (href.startsWith('/#')) {
      const id = href.slice(2);
      if (!isHome) {
        navigate('/');
        setTimeout(() => {
          document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
        return;
      }

      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navTextClass = 'text-slate-700 hover:text-indigo-700 hover:bg-indigo-50';

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm border-b border-slate-100' : 'bg-transparent'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-indigo-700 flex items-center justify-center shadow-sm group-hover:bg-indigo-800 transition-all">
              <span className="text-white font-bold text-sm">TB</span>
            </div>
            <span className="font-bold text-lg text-slate-900 transition-colors">
              Time Bank
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-1">
            <div className="relative group">
              <button
                type="button"
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${navTextClass}`}
              >
                About
                <ChevronDown className="h-4 w-4 transition-transform group-hover:rotate-180" />
              </button>
              <div className="invisible absolute left-0 top-full min-w-56 rounded-xl border border-slate-200 bg-white p-2 opacity-0 shadow-lg transition-all group-hover:visible group-hover:opacity-100">
                {aboutLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => handleNavClick(link.href)}
                    className="block w-full rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-indigo-50 hover:text-indigo-700"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            </div>

            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${navTextClass}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            {userRole ? (
              <div className="flex items-center gap-3">
                <span className={`text-sm font-medium px-3 py-1 rounded-full ${
                  userRole === 'alumni' ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-100 text-slate-700'
                }`}>
                  {userRole === 'alumni' ? 'Alumni' : 'Requestor'}
                </span>
                <Link
                  to={userRole === 'alumni' ? '/alumni/dashboard' : '/requestor/dashboard'}
                  className={`text-sm font-medium px-4 py-2 rounded-lg transition-all ${
                    'bg-indigo-700 text-white hover:bg-indigo-800'
                  }`}
                >
                  Dashboard
                </Link>
                <button
                  onClick={logout}
                  className={`text-sm font-medium transition-colors ${
                    'text-slate-500 hover:text-red-500'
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
                    'bg-indigo-700 text-white hover:bg-indigo-800 shadow-sm'
                  }`}
                >
                  Alumni Login
                </Link>
                <Link
                  to="/requestor/profile"
                  className={`text-sm font-semibold px-4 py-2 rounded-xl border-2 transition-all ${
                    'border-indigo-700 text-indigo-700 hover:bg-indigo-50'
                  }`}
                >
                  Requestor Login
                </Link>
              </>
            )}
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 rounded-lg text-slate-700"
            aria-label="Toggle navigation"
          >
            <div className="w-5 h-0.5 bg-current mb-1 transition-all" style={{ transform: mobileOpen ? 'rotate(45deg) translate(4px, 4px)' : '' }} />
            <div className="w-5 h-0.5 bg-current mb-1" style={{ opacity: mobileOpen ? 0 : 1 }} />
            <div className="w-5 h-0.5 bg-current transition-all" style={{ transform: mobileOpen ? 'rotate(-45deg) translate(4px, -4px)' : '' }} />
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 shadow-xl">
          <div className="px-4 py-4 space-y-1">
            <button
              onClick={() => setMobileAboutOpen(!mobileAboutOpen)}
              className="flex w-full items-center justify-between px-4 py-2.5 rounded-lg text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 font-medium transition-all"
            >
              About
              <ChevronDown className={`h-4 w-4 transition-transform ${mobileAboutOpen ? 'rotate-180' : ''}`} />
            </button>
            {mobileAboutOpen && (
              <div className="pl-4 space-y-1">
                {aboutLinks.map((link) => (
                  <button
                    key={link.label}
                    onClick={() => handleNavClick(link.href)}
                    className="block w-full text-left px-4 py-2 rounded-lg text-sm text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 font-medium transition-all"
                  >
                    {link.label}
                  </button>
                ))}
              </div>
            )}

            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="block w-full text-left px-4 py-2.5 rounded-lg text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 font-medium transition-all"
              >
                {link.label}
              </button>
            ))}

            <div className="pt-3 border-t border-slate-100 space-y-2">
              {userRole ? (
                <>
                  <Link
                    to={userRole === 'alumni' ? '/alumni/dashboard' : '/requestor/dashboard'}
                    className="block text-center bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-semibold"
                    onClick={() => setMobileOpen(false)}
                  >
                    Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      setMobileOpen(false);
                    }}
                    className="block w-full text-center text-red-500 px-4 py-2 font-medium"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/alumni/profile"
                    onClick={() => setMobileOpen(false)}
                    className="block text-center bg-indigo-700 text-white px-4 py-2.5 rounded-xl font-semibold"
                  >
                    Alumni Login
                  </Link>
                  <Link
                    to="/requestor/profile"
                    onClick={() => setMobileOpen(false)}
                    className="block text-center border-2 border-indigo-700 text-indigo-700 px-4 py-2.5 rounded-xl font-semibold"
                  >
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
