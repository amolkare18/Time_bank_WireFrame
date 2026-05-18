import { Link, useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { engagementVerticals } from '../../data/mockData';

export default function RequestorEVDetails() {
  const { evId } = useParams();
  const { userRole, requestedPrograms } = useApp();
  const navigate = useNavigate();
  const ev = engagementVerticals.find(e => e.id === Number(evId));

  if (!userRole) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="text-5xl mb-4">🔒</div>
          <Link to="/requestor/profile" className="bg-sky-600 text-white px-6 py-3 rounded-xl font-semibold mt-4 inline-block">Go to Login</Link>
        </div>
      </div>
    );
  }

  if (!ev) return (
    <div className="min-h-screen flex items-center justify-center pt-16">
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-4">Vertical not found</h2>
        <Link to="/requestor/verticals" className="bg-sky-600 text-white px-6 py-3 rounded-xl">Back</Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-white pt-16">
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img src={ev.banner} alt={ev.title} className="w-full h-full object-cover" />
        <div className={`absolute inset-0 bg-gradient-to-t ${ev.color} opacity-70`} />
        <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 max-w-7xl mx-auto">
          <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm font-medium mb-4 w-fit transition-colors">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Verticals
          </button>
          <div className="flex items-center gap-4">
            <div className="text-5xl">{ev.icon}</div>
            <div>
              <h1 className="text-4xl md:text-5xl font-extrabold text-white">{ev.title}</h1>
              <p className="text-white/80 text-lg mt-1">{ev.subprograms.length} Subprograms Available</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-slate-50 rounded-3xl p-8">
              <h2 className="text-2xl font-bold text-slate-800 mb-4">About This Vertical</h2>
              <p className="text-slate-600 leading-relaxed">{ev.description}</p>
            </div>

            <div className={`rounded-3xl p-8 ${ev.lightColor} border ${ev.borderColor}`}>
              <h2 className="text-2xl font-bold text-slate-800 mb-4">Impact So Far</h2>
              <p className={`leading-relaxed font-medium ${ev.accentColor}`}>{ev.impact}</p>
            </div>

            <div>
              <h2 className="text-2xl font-bold text-slate-800 mb-6">Available Subprograms</h2>
              <div className="space-y-4">
                {ev.subprograms.map((sp) => {
                  const isRequested = requestedPrograms.find(p => p.subprogramId === sp.id);
                  return (
                    <div
                      key={sp.id}
                      className="group bg-white border border-slate-100 rounded-2xl p-6 hover:shadow-lg transition-all cursor-pointer hover:border-sky-100"
                      onClick={() => navigate(`/requestor/ev/${ev.id}/subprogram/${sp.id}`)}
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-lg font-bold text-slate-800 group-hover:text-sky-600 transition-colors">{sp.title}</h3>
                            {isRequested && (
                              <span className="bg-sky-100 text-sky-700 text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0">✓ Requested</span>
                            )}
                          </div>
                          <p className="text-slate-500 text-sm leading-relaxed mb-3">{sp.description}</p>
                          <div className="flex flex-wrap gap-2">
                            <span className="bg-slate-100 text-slate-600 text-xs font-medium px-3 py-1 rounded-full">⏱ {sp.duration}</span>
                            <span className={`text-xs font-medium px-3 py-1 rounded-full ${sp.mode === 'Online' ? 'bg-emerald-100 text-emerald-700' : sp.mode === 'Offline' ? 'bg-orange-100 text-orange-700' : 'bg-violet-100 text-violet-700'}`}>
                              {sp.mode === 'Online' ? '💻' : sp.mode === 'Offline' ? '🏢' : '🔄'} {sp.mode}
                            </span>
                          </div>
                        </div>
                        <svg className="w-5 h-5 text-slate-300 group-hover:text-sky-500 flex-shrink-0 mt-1 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-5">
            <div className="bg-gradient-to-br from-sky-500 to-blue-600 rounded-3xl p-6 text-white">
              <h3 className="font-bold text-lg mb-3">Request Mentorship</h3>
              <p className="text-sky-100 text-sm mb-4">Choose a subprogram to submit your request. Alumni mentors will be matched based on your needs.</p>
              <div className="space-y-2">
                {ev.subprograms.map(sp => (
                  <button key={sp.id} onClick={() => navigate(`/requestor/ev/${ev.id}/subprogram/${sp.id}`)} className="w-full text-left bg-white/10 hover:bg-white/20 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition-all">
                    {sp.title} →
                  </button>
                ))}
              </div>
            </div>

            <Link to="/requestor/dashboard" className="flex items-center justify-center gap-2 bg-slate-100 hover:bg-sky-50 text-slate-700 hover:text-sky-600 font-semibold px-4 py-3 rounded-2xl transition-all text-sm">
              📋 View My Dashboard
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
