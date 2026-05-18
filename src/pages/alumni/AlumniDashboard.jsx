import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import toast from 'react-hot-toast';

export default function AlumniDashboard() {
  const { userRole, userProfile, pledgedPrograms, removePledge } = useApp();
  const navigate = useNavigate();
  const [confirmDelete, setConfirmDelete] = useState(null);

  if (!userRole || userRole !== 'alumni') {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="text-5xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold mb-2">Please log in as Alumni</h2>
          <Link to="/alumni/profile" className="bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-all mt-4 inline-block">Go to Login</Link>
        </div>
      </div>
    );
  }

  const totalHours = pledgedPrograms.reduce((sum, p) => sum + (Number(p.hours) || 0), 0);

  const handleRemove = (subprogramId, title) => {
    if (confirmDelete === subprogramId) {
      removePledge(subprogramId);
      toast.success(`Removed pledge for "${title}"`, { icon: '🗑️' });
      setConfirmDelete(null);
    } else {
      setConfirmDelete(subprogramId);
      setTimeout(() => setConfirmDelete(null), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-indigo-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">

        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
          <div>
            <p className="text-indigo-600 font-semibold text-sm mb-1">Alumni Dashboard</p>
            <h1 className="text-4xl font-extrabold text-slate-800 mb-1">
              Welcome back, {userProfile?.name?.split(' ')[0] || 'Alumni'}! 👋
            </h1>
            <p className="text-slate-500">{userProfile?.batch} · {userProfile?.company || 'IIT Bombay Alumni'}</p>
          </div>
          <Link
            to="/alumni/verticals"
            className="inline-flex items-center gap-2 bg-indigo-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-indigo-700 transition-all shadow-md"
          >
            + Pledge More Time
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">
          {[
            { label: 'Programs Pledged', value: pledgedPrograms.length, icon: '📋', color: 'from-violet-500 to-indigo-500' },
            { label: 'Total Hours Pledged', value: `${totalHours}h`, icon: '⏱', color: 'from-emerald-500 to-teal-500' },
            { label: 'Active Verticals', value: [...new Set(pledgedPrograms.map(p => p.evId))].length, icon: '🎯', color: 'from-orange-500 to-amber-500' },
            { label: 'Expertise Areas', value: userProfile?.expertise ? userProfile.expertise.split(',').length : '—', icon: '🧠', color: 'from-rose-500 to-pink-500' },
          ].map((stat, i) => (
            <div key={i} className={`bg-gradient-to-br ${stat.color} rounded-3xl p-6 text-white shadow-md`}>
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-black mb-1">{stat.value}</div>
              <div className="text-sm text-white/80">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Profile card */}
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          <div className="bg-white rounded-3xl p-7 border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 text-lg mb-4">Your Profile</h3>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl">
                {userProfile?.name?.split(' ').map(n => n[0]).join('').slice(0, 2) || 'A'}
              </div>
              <div>
                <h4 className="font-bold text-slate-800">{userProfile?.name}</h4>
                <p className="text-indigo-600 text-sm font-medium">{userProfile?.batch}</p>
                <p className="text-slate-500 text-xs">{userProfile?.designation} {userProfile?.company ? `@ ${userProfile.company}` : ''}</p>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              {userProfile?.expertise && (
                <div className="flex flex-wrap gap-1.5">
                  {userProfile.expertise.split(',').map((e, i) => (
                    <span key={i} className="bg-indigo-50 text-indigo-700 text-xs font-medium px-2.5 py-1 rounded-full">
                      {e.trim()}
                    </span>
                  ))}
                </div>
              )}
              {userProfile?.bio && (
                <p className="text-slate-500 text-xs leading-relaxed mt-3 line-clamp-3">{userProfile.bio}</p>
              )}
            </div>
          </div>

          {/* Impact summary */}
          <div className="md:col-span-2 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-3xl p-7 text-white">
            <h3 className="font-bold text-xl mb-4">Your Impact Summary</h3>
            {pledgedPrograms.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-3">🌱</div>
                <p className="text-indigo-200">You haven't pledged any time yet. Start by browsing engagement verticals!</p>
                <Link to="/alumni/verticals" className="inline-block mt-4 bg-white text-indigo-700 font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-indigo-50 transition-colors">
                  Browse Verticals →
                </Link>
              </div>
            ) : (
              <div>
                <p className="text-indigo-200 mb-5">
                  You've committed <strong className="text-white text-xl">{totalHours} hours</strong> across{' '}
                  <strong className="text-white">{pledgedPrograms.length} programs</strong>.
                  That's {totalHours * 3}+ students you could potentially impact!
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {[...new Set(pledgedPrograms.map(p => p.evTitle))].slice(0, 3).map((ev, i) => (
                    <div key={i} className="bg-white/10 rounded-2xl p-3 text-center">
                      <p className="text-sm font-semibold text-white">{ev}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Pledged Programs */}
        <div>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">
            Pledged Programs
            {pledgedPrograms.length > 0 && (
              <span className="ml-2 text-base font-medium text-slate-400">({pledgedPrograms.length})</span>
            )}
          </h2>

          {pledgedPrograms.length === 0 ? (
            <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-16 text-center">
              <div className="text-5xl mb-4">📭</div>
              <h3 className="text-xl font-bold text-slate-700 mb-2">No pledges yet</h3>
              <p className="text-slate-400 mb-6">Browse engagement verticals and pledge your time to programs that match your expertise.</p>
              <Link
                to="/alumni/verticals"
                className="inline-flex items-center gap-2 bg-indigo-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-indigo-700 transition-all"
              >
                Explore Verticals →
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-5">
              {pledgedPrograms.map((pledge) => (
                <div key={pledge.subprogramId} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-all">
                  {/* Color strip */}
                  <div className={`h-1.5 bg-gradient-to-r ${pledge.evColor}`} />

                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <div className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-gradient-to-r ${pledge.evColor} text-white mb-2`}>
                          <span>{pledge.evIcon}</span>
                          <span>{pledge.evTitle}</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-800">{pledge.spTitle}</h3>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 mb-4">
                      {[
                        { label: 'Hours', value: `${pledge.hours}h` },
                        { label: 'Mode', value: pledge.mode },
                        { label: 'Pledged', value: pledge.pledgedAt },
                      ].map((item, i) => (
                        <div key={i} className="bg-slate-50 rounded-xl p-2.5 text-center">
                          <p className="text-xs text-slate-400 mb-0.5">{item.label}</p>
                          <p className="text-sm font-bold text-slate-700">{item.value}</p>
                        </div>
                      ))}
                    </div>

                    {pledge.availability && (
                      <p className="text-xs text-slate-500 mb-4">📅 Available: {pledge.availability}</p>
                    )}

                    <div className="flex gap-3">
                      <button
                        onClick={() => navigate(`/alumni/ev/${pledge.evId}/subprogram/${pledge.subprogramId}`)}
                        className="flex-1 bg-indigo-50 text-indigo-600 font-semibold py-2.5 rounded-xl text-sm hover:bg-indigo-100 transition-all"
                      >
                        ✏️ Edit Pledge
                      </button>
                      <button
                        onClick={() => handleRemove(pledge.subprogramId, pledge.spTitle)}
                        className={`flex-1 font-semibold py-2.5 rounded-xl text-sm transition-all ${
                          confirmDelete === pledge.subprogramId
                            ? 'bg-red-500 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-600'
                        }`}
                      >
                        {confirmDelete === pledge.subprogramId ? '⚠️ Confirm Remove' : '🗑️ Remove'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
