import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const sections = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'engage', label: 'Engage' },
  { id: 'events', label: 'Events' },
  { id: 'programs', label: 'Programs' },
  { id: 'contact', label: 'Contact' },
];

export default function Sidebar() {
  const [activeSection, setActiveSection] = useState('home');
  const [visible, setVisible] = useState(false);
  const { userRole } = useApp();
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    if (!isHome) return;
    const timer = setTimeout(() => setVisible(true), 500);
    return () => clearTimeout(timer);
  }, [isHome]);

  useEffect(() => {
    if (!isHome) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-30% 0px -60% 0px' }
    );
    sections.forEach(s => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [isHome]);

  if (!isHome || !visible) return null;

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-2">
      {/* Jump section */}
      <div className="bg-white rounded-2xl shadow-xl border border-slate-100 p-3 w-48">
        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3 px-2">Jump to</p>
        <div className="space-y-0.5">
          {sections.map(section => (
            <button
              key={section.id}
              onClick={() => scrollTo(section.id)}
              className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                activeSection === section.id
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:bg-indigo-50 hover:text-indigo-600'
              }`}
            >
              <span className="flex items-center gap-2">
                <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${
                  activeSection === section.id ? 'bg-white' : 'bg-slate-300'
                }`} />
                {section.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Quick login buttons */}
      {!userRole && (
        <div className="flex flex-col gap-2 w-48">
          <Link
            to="/alumni/profile"
            className="block text-center bg-gradient-to-r from-violet-600 to-indigo-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md hover:shadow-indigo-300 hover:scale-[1.02] transition-all duration-200"
          >
            🎓 Login as Alumni
          </Link>
          <Link
            to="/requestor/profile"
            className="block text-center bg-gradient-to-r from-sky-500 to-blue-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl shadow-md hover:shadow-sky-300 hover:scale-[1.02] transition-all duration-200"
          >
            📋 Login as Requestor
          </Link>
        </div>
      )}
    </div>
  );
}
