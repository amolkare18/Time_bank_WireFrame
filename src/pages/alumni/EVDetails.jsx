import { Link, useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { engagementVerticals } from '../../data/mockData';

export default function EVDetails() {
  const { evId } = useParams();
  const { userRole, pledgedPrograms } = useApp();
  const navigate = useNavigate();
  const ev = engagementVerticals.find(e => e.id === Number(evId));

  if (!userRole) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="text-5xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold mb-2">Please log in first</h2>
          <Link to="/alumni/profile" className="btn-primary mt-4 inline-block">Go to Login</Link>
        </div>
      </div>
    );
  }

  if (!ev) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="text-5xl mb-4">😕</div>
          <h2 className="text-2xl font-bold mb-2">Vertical not found</h2>
          <Link to="/alumni/verticals" className="btn-primary mt-4 inline-block">Back to Verticals</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-16">
      {/* Banner */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img src={ev.banner} alt={ev.title} className="w-full h-full object-cover" />
        <div className={`absolute inset-0 bg-gradient-to-t ${ev.color} opacity-70`} />
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 max-w-7xl mx-auto">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium mb-4 transition-colors w-fit"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Verticals
          </button>
          <div className="flex items-center gap-4">
            <div className="text-5xl">{ev.icon}</div>
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white">{ev.title}</h1>
              <p className="text-white/80 text-lg mt-1">{ev.subprograms.length} Subprograms</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-10">

          {/* Main content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Description */}
            <div className="bg-slate-50 rounded-3xl p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">About This Vertical</h2>
              <p className="text-slate-600 leading-relaxed">{ev.description}</p>
            </div>

            {/* Impact */}
            <div className={`rounded-3xl p-8 ${ev.lightColor} border ${ev.borderColor}`}>
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Impact So Far</h2>
              <p className={`leading-relaxed font-medium ${ev.accentColor}`}>{ev.impact}</p>
            </div>

            {/* Subprograms */}
            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-6">Program Portfolio</h2>
              <div className="space-y-4">
                {ev.subprograms.map((sp) => {
                  const isPledged = pledgedPrograms.find(p => p.subprogramId === sp.id);
                  return (
                    <div
                      key={sp.id}
                      className="group bg-white border border-slate-100 rounded-2xl p-6 hover:shadow-lg transition-all cursor-pointer hover:border-indigo-100"
                      onClick={() => navigate(`/alumni/ev/${ev.id}/subprogram/${sp.id}`)}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-lg font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">
                              {sp.title}
                            </h3>
                            {isPledged && (
                              <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0">
                                ✓ Pledged
                              </span>
                            )}
                          </div>
                          <p className="text-slate-500 text-sm leading-relaxed mb-3">{sp.description}</p>
                          <div className="flex flex-wrap gap-2">
                            <span className="bg-slate-100 text-slate-600 text-xs font-medium px-3 py-1 rounded-full">
                              ⏱ {sp.duration}
                            </span>
                            <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                              sp.mode === 'Online' ? 'bg-emerald-100 text-emerald-700' :
                              sp.mode === 'Offline' ? 'bg-orange-100 text-orange-700' :
                              'bg-violet-100 text-violet-700'
                            }`}>
                              {sp.mode === 'Online' ? '💻' : sp.mode === 'Offline' ? '🏢' : '🔄'} {sp.mode}
                            </span>
                          </div>
                        </div>
                        <svg className="w-5 h-5 text-slate-300 group-hover:text-indigo-500 flex-shrink-0 mt-1 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-5">
            <div className={`rounded-3xl p-6 bg-gradient-to-br ${ev.color} text-white`}>
              <h3 className="font-bold text-lg mb-3">Ready to Mentor?</h3>
              <p className="text-white/80 text-sm mb-4">Choose any subprogram below to pledge your hours. Your expertise can transform a student's trajectory.</p>
              <div className="space-y-2">
                {ev.subprograms.map(sp => (
                  <button
                    key={sp.id}
                    onClick={() => navigate(`/alumni/ev/${ev.id}/subprogram/${sp.id}`)}
                    className="w-full text-left bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-all"
                  >
                    {sp.title} →
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6">
              <h4 className="font-bold text-amber-800 mb-2">💡 Suggestion</h4>
              <p className="text-amber-700 text-sm">Want to run a custom session not listed here? Reach out to us at{' '}
                <span className="font-bold text-amber-900">timebank@iitb.ac.in</span>
              </p>
            </div>

            <Link
              to="/alumni/dashboard"
              className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-600 font-semibold px-4 py-3 rounded-2xl transition-all text-sm"
            >
              📋 View My Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
