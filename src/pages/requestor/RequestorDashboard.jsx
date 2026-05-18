import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import toast from 'react-hot-toast';

const statusColors = {
  'Pending Match': 'bg-amber-100 text-amber-700',
  'Matched': 'bg-emerald-100 text-emerald-700',
  'In Progress': 'bg-sky-100 text-sky-700',
  'Completed': 'bg-violet-100 text-violet-700',
};

export default function RequestorDashboard() {
  const { userRole, userProfile, requestedPrograms, removeRequest } = useApp();
  const navigate = useNavigate();
  const [confirmDelete, setConfirmDelete] = useState(null);

  if (!userRole || userRole !== 'requestor') {
    return (
      <div className="min-h-screen flex items-center justify-center pt-16">
        <div className="text-center">
          <div className="text-5xl mb-4">🔒</div>
          <h2 className="text-2xl font-bold mb-2">Please log in as Requestor</h2>
          <Link to="/requestor/profile" className="bg-sky-600 text-white px-6 py-3 rounded-xl font-semibold mt-4 inline-block hover:bg-sky-700">Go to Login</Link>
        </div>
      </div>
    );
  }

  const totalHours = requestedPrograms.reduce((sum, p) => sum + (Number(p.hours) || 0), 0);

  const handleRemove = (subprogramId, title) => {
    if (confirmDelete === subprogramId) {
      removeRequest(subprogramId);
      toast.success(`Removed request for "${title}"`, { icon: '🗑️' });
      setConfirmDelete(null);
    } else {
      setConfirmDelete(subprogramId);
      setTimeout(() => setConfirmDelete(null), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-50 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-12">

        <div className="flex items-center justify-between flex-wrap gap-4 mb-10">
          <div>
            <p className="text-sky-600 font-semibold text-sm mb-1">Requestor Dashboard</p>
            <h1 className="text-4xl font-extrabold text-slate-800 mb-1">
              Welcome, {userProfile?.name?.split(' ')[0] || 'Student'}! 👋
            </h1>
            <p className="text-slate-500">
              {userProfile?.program} · {userProfile?.year}
              {userProfile?.department ? ` · ${userProfile.department}` : ''}
            </p>
          </div>
          <Link to="/requestor/verticals" className="inline-flex items-center gap-2 bg-sky-600 text-white font-semibold px-5 py-2.5 rounded-xl hover:bg-sky-700 transition-all shadow-md">
            + New Request
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-10">
          {[
            { label: 'Requests Submitted', value: requestedPrograms.length, icon: '📤', color: 'from-sky-500 to-blue-500' },
            { label: 'Total Hours Requested', value: `${totalHours}h`, icon: '⏱', color: 'from-violet-500 to-indigo-500' },
            { label: 'Verticals Explored', value: [...new Set(requestedPrograms.map(p => p.evId))].length, icon: '🎯', color: 'from-emerald-500 to-teal-500' },
            { label: 'Pending Matches', value: requestedPrograms.filter(p => p.status === 'Pending Match').length, icon: '⏳', color: 'from-amber-500 to-orange-500' },
          ].map((stat, i) => (
            <div key={i} className={`bg-gradient-to-br ${stat.color} rounded-3xl p-6 text-white shadow-md`}>
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-black mb-1">{stat.value}</div>
              <div className="text-sm text-white/80">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Profile + Summary */}
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          <div className="bg-white rounded-3xl p-7 border border-slate-100 shadow-sm">
            <h3 className="font-bold text-slate-800 text-lg mb-4">Your Profile</h3>
            <div className="flex items-center gap-4 mb-5">
              <div className="w-16 h-16 bg-gradient-to-br from-sky-500 to-blue-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl">
                {userProfile?.name?.split(' ').map(n => n[0]).join('').slice(0, 2) || 'S'}
              </div>
              <div>
                <h4 className="font-bold text-slate-800">{userProfile?.name}</h4>
                <p className="text-sky-600 text-sm font-medium">{userProfile?.program} · {userProfile?.year}</p>
                {userProfile?.department && <p className="text-slate-500 text-xs">{userProfile.department}</p>}
              </div>
            </div>
            {userProfile?.goals && (
              <div>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Goals</p>
                <p className="text-slate-600 text-sm leading-relaxed line-clamp-4">{userProfile.goals}</p>
              </div>
            )}
          </div>

          <div className="md:col-span-2 bg-gradient-to-br from-sky-500 to-blue-600 rounded-3xl p-7 text-white">
            <h3 className="font-bold text-xl mb-4">Your Journey</h3>
            {requestedPrograms.length === 0 ? (
              <div className="text-center py-8">
                <div className="text-4xl mb-3">🚀</div>
                <p className="text-sky-200">You haven't submitted any requests yet. Explore verticals and connect with mentors!</p>
                <Link to="/requestor/verticals" className="inline-block mt-4 bg-white text-sky-700 font-bold px-5 py-2.5 rounded-xl text-sm hover:bg-sky-50 transition-colors">
                  Explore Verticals →
                </Link>
              </div>
            ) : (
              <div>
                <p className="text-sky-100 mb-5">
                  You've requested <strong className="text-white text-xl">{totalHours} hours</strong> of mentorship across{' '}
                  <strong className="text-white">{requestedPrograms.length} programs</strong>.
                  Our team is working to find you the perfect match!
                </p>
                <div className="bg-white/10 rounded-2xl p-4">
                  <p className="text-white text-sm font-semibold mb-2">Status Overview</p>
                  <div className="grid grid-cols-2 gap-2">
                    {['Pending Match', 'Matched', 'In Progress', 'Completed'].map(status => {
                      const count = requestedPrograms.filter(p => p.status === status).length;
                      return (
                        <div key={status} className="bg-white/10 rounded-xl px-3 py-2 flex items-center justify-between">
                          <span className="text-xs text-sky-100">{status}</span>
                          <span className="text-white font-bold">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Requests */}
        <div>
          <h2 className="text-2xl font-bold text-slate-800 mb-6">
            Your Requests
            {requestedPrograms.length > 0 && (
              <span className="ml-2 text-base font-medium text-slate-400">({requestedPrograms.length})</span>
            )}
          </h2>

          {requestedPrograms.length === 0 ? (
            <div className="bg-white rounded-3xl border border-dashed border-slate-200 p-16 text-center">
              <div className="text-5xl mb-4">📭</div>
              <h3 className="text-xl font-bold text-slate-700 mb-2">No requests yet</h3>
              <p className="text-slate-400 mb-6">Browse engagement verticals and submit your first mentorship request.</p>
              <Link to="/requestor/verticals" className="inline-flex items-center gap-2 bg-sky-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-sky-700 transition-all">
                Explore Verticals →
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 gap-5">
              {requestedPrograms.map((req) => (
                <div key={req.subprogramId} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-all">
                  <div className={`h-1.5 bg-gradient-to-r ${req.evColor}`} />
                  <div className="p-6">
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <div className={`inline-flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-full bg-gradient-to-r ${req.evColor} text-white mb-2`}>
                          <span>{req.evIcon}</span>
                          <span>{req.evTitle}</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-800">{req.spTitle}</h3>
                      </div>
                      <span className={`text-xs font-bold px-2.5 py-1 rounded-full flex-shrink-0 ${statusColors[req.status] || 'bg-slate-100 text-slate-600'}`}>
                        {req.status}
                      </span>
                    </div>

                    <p className="text-slate-500 text-sm leading-relaxed mb-4 line-clamp-2">{req.description}</p>

                    <div className="grid grid-cols-3 gap-3 mb-4">
                      {[
                        { label: 'Hours', value: `${req.hours}h` },
                        { label: 'Mode', value: req.mode },
                        { label: 'Requested', value: req.requestedAt },
                      ].map((item, i) => (
                        <div key={i} className="bg-slate-50 rounded-xl p-2.5 text-center">
                          <p className="text-xs text-slate-400 mb-0.5">{item.label}</p>
                          <p className="text-sm font-bold text-slate-700">{item.value}</p>
                        </div>
                      ))}
                    </div>

                    {req.outcome && (
                      <div className="bg-sky-50 rounded-xl p-3 mb-4">
                        <p className="text-xs font-bold text-sky-600 mb-1">Expected Outcome</p>
                        <p className="text-xs text-slate-600 line-clamp-2">{req.outcome}</p>
                      </div>
                    )}

                    <div className="flex gap-3">
                      <button
                        onClick={() => navigate(`/requestor/ev/${req.evId}/subprogram/${req.subprogramId}`)}
                        className="flex-1 bg-sky-50 text-sky-600 font-semibold py-2.5 rounded-xl text-sm hover:bg-sky-100 transition-all"
                      >
                        ✏️ Edit Request
                      </button>
                      <button
                        onClick={() => handleRemove(req.subprogramId, req.spTitle)}
                        className={`flex-1 font-semibold py-2.5 rounded-xl text-sm transition-all ${
                          confirmDelete === req.subprogramId
                            ? 'bg-red-500 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-red-50 hover:text-red-600'
                        }`}
                      >
                        {confirmDelete === req.subprogramId ? '⚠️ Confirm Remove' : '🗑️ Remove'}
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
