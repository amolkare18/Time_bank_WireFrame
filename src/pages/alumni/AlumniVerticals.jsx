import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { engagementVerticals } from '../../data/mockData';

export default function AlumniVerticals() {
  const { userProfile, userRole, pledgedPrograms } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  if (!userRole) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="text-5xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold text-slate-700 mb-2">Access Restricted</h2>
          <p className="text-slate-500 mb-6">Please log in as an Alumni first.</p>
          <Link to="/alumni/profile" className="btn-primary">Go to Login</Link>
        </div>
      </div>
    );
  }

  const filtered = engagementVerticals.filter(ev =>
    ev.title.toLowerCase().includes(search.toLowerCase()) ||
    ev.shortDesc.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <p className="text-indigo-600 font-semibold text-sm mb-1">Welcome, {userProfile?.name || 'Alumni'} 👋</p>
              <h1 className="text-4xl font-extrabold text-slate-800 mb-2">Engagement Verticals</h1>
              <p className="text-slate-500">Choose a vertical to explore programs and pledge your time.</p>
            </div>
            <div className="flex items-center gap-3">
              {pledgedPrograms.length > 0 && (
                <Link
                  to="/alumni/dashboard"
                  className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold px-4 py-2.5 rounded-xl text-sm hover:bg-emerald-100 transition-all"
                >
                  📋 My Pledges ({pledgedPrograms.length})
                </Link>
              )}
              <Link
                to="/alumni/dashboard"
                className="inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold px-4 py-2.5 rounded-xl text-sm hover:bg-indigo-700 transition-all"
              >
                Dashboard →
              </Link>
            </div>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-8 max-w-lg">
          <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            type="text"
            placeholder="Search verticals..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-11 pr-4 py-3 rounded-2xl border border-slate-200 bg-white focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100 outline-none text-sm shadow-sm"
          />
        </div>

        {/* EV Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((ev) => {
            const pledgedCount = pledgedPrograms.filter(p => p.evId === ev.id).length;
            return (
              <div
                key={ev.id}
                className="group bg-white rounded-3xl overflow-hidden border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer"
                onClick={() => navigate(`/alumni/ev/${ev.id}`)}
              >
                {/* Top gradient bar */}
                <div className={`h-2 bg-gradient-to-r ${ev.color}`} />

                <div className="p-7">
                  <div className="flex items-start justify-between mb-4">
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${ev.color} flex items-center justify-center text-2xl shadow-md group-hover:scale-110 transition-transform`}>
                      {ev.icon}
                    </div>
                    {pledgedCount > 0 && (
                      <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-full">
                        {pledgedCount} pledged
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:text-indigo-600 transition-colors">
                    {ev.title}
                  </h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-5">{ev.shortDesc}</p>

                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400 font-medium">
                      {ev.subprograms.length} subprograms
                    </span>
                    <span className={`inline-flex items-center gap-1 text-xs font-bold ${ev.accentColor} group-hover:gap-2 transition-all`}>
                      Know More →
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <div className="text-4xl mb-3">🔍</div>
            <p className="text-slate-500">No verticals match your search. Try a different keyword.</p>
          </div>
        )}
      </div>
    </div>
  );
}
